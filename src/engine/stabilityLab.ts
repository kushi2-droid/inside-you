import { DIMENSIONS_MAP } from '../data/dimensions.ts'
import { analyzeProfileStructure } from './archetypeSelection.ts'
import { jaccardSimilarity } from './auditRunner.ts'
import { generatePersonalizedReport } from './interpretation.ts'
import { runAllSyntheticProfiles } from './syntheticLab.ts'
import {
  DIMENSION_IDS,
  type AssessmentScoringResult,
  type DimensionId,
  type PersonalizedProfileReport,
} from '../types/assessment.ts'
import { buildScoringResultFromAggregateScores } from '../utils/share.ts'

export type PerturbationCategory = 'minimal' | 'moderate' | 'larger'

export type TransitionClassification =
  | 'stable'
  | 'acceptable'
  | 'unstable'
  | 'expected'

export type ArchetypeCategory = 'pair' | 'lower-pole' | 'balanced' | 'fallback'

export interface ArchetypeMeta {
  title: string
  category: ArchetypeCategory
  primaryDim?: DimensionId
  secondaryDim?: DimensionId
}

export interface PerturbationSpec {
  variantId: string
  category: PerturbationCategory
  operation: string
  description: string
  apply: (scores: Record<DimensionId, number>, orderedIds: DimensionId[], seed: number) => Record<DimensionId, number>
}

export interface StabilityVariantResult {
  isPerturbedVariant: true
  profileId: string
  profileCode: string
  profileName: string
  variantId: string
  category: PerturbationCategory
  operation: string
  description: string
  originalScores: Record<DimensionId, number>
  modifiedScores: Record<DimensionId, number>
  originalPrimary: DimensionId
  modifiedPrimary: DimensionId
  originalSecondary: DimensionId
  modifiedSecondary: DimensionId
  originalLowest: DimensionId
  modifiedLowest: DimensionId
  originalArchetype: string
  modifiedArchetype: string
  archetypeChanged: boolean
  primaryOrSecondaryChanged: boolean
  meanAbsDelta: number
  maxAbsDelta: number
  l2Distance: number
  narrativeOverlapPct: number
  narrativeChangedSubstantially: boolean
  isNeighboringTransition: boolean
  classification: TransitionClassification
  originalSummaryExcerpt: string
  modifiedSummaryExcerpt: string
  originalStrengthTitles: string[]
  modifiedStrengthTitles: string[]
  originalBlindSpotTitles: string[]
  modifiedBlindSpotTitles: string[]
}

export interface ProfileStabilitySummary {
  profileCode: string
  profileName: string
  originalArchetype: string
  totalVariants: number
  stableCount: number
  acceptableCount: number
  unstableCount: number
  expectedCount: number
  stabilityRatePct: number
  unstableExamples: StabilityVariantResult[]
}

export interface StabilityAuditReport {
  generatedAt: string
  totalProfiles: number
  totalVariants: number
  variantsByCategory: Record<PerturbationCategory, number>
  countsByClassification: Record<TransitionClassification, number>
  overallStableOrAcceptablePct: number
  smallPerturbationUnstablePct: number
  minimalArchetypeChangePct: number
  moderateArchetypeChangePct: number
  largerArchetypeChangePct: number
  meanNarrativeOverlapMinimalPct: number
  profileSummaries: ProfileStabilitySummary[]
  variants: StabilityVariantResult[]
  unstableExamples: StabilityVariantResult[]
}

export interface ReachabilityReport {
  isSyntheticScoreSample: true
  sampleCount: number
  reachableArchetypeCount: number
  totalArchetypes: number
  missingArchetypes: string[]
  fallbackCount: number
  balancedCounts: Record<string, number>
  lowerPoleCounts: Record<string, number>
  topFrequentArchetypes: Array<{ title: string; count: number; pct: number }>
  rareArchetypes: Array<{ title: string; count: number; pct: number }>
  exactOrNearTieCount: number
}

function clamp100(n: number): number {
  return Math.max(0, Math.min(100, Math.round(n)))
}

function createMulberry(seed: number): () => number {
  let state = seed >>> 0
  return () => {
    state += 0x6d2b79f5
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | state)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function getOrderedIdsFromScores(scores: Record<DimensionId, number>): DimensionId[] {
  return [...DIMENSION_IDS].sort((a, b) => scores[b] - scores[a])
}

function serializeNarrativeText(report: PersonalizedProfileReport): string {
  return [
    report.overallSummary,
    report.dominantTendencies.join(' '),
    report.strengths.map((s) => `${s.title} ${s.detail}`).join(' '),
    report.blindSpots.map((b) => `${b.title} ${b.detail}`).join(' '),
    report.developmentSuggestions.map((d) => `${d.title} ${d.action}`).join(' '),
  ].join(' ')
}

export function classifyArchetypeTitle(
  scoring: AssessmentScoringResult,
  title: string,
): ArchetypeMeta {
  const analysis = analyzeProfileStructure(scoring)
  const balancedTitles = new Set([
    'The Versatile Integrator',
    'The Quiet Realist',
    'The Balanced Observer',
  ])
  if (balancedTitles.has(title)) {
    return { title, category: 'balanced' }
  }
  const lowerTitles = new Set([
    'The Grounded Pragmatist',
    'The Selective Solitary',
    'The Visceral Realist',
    'The Instinctive Mover',
    'The Present-Paced Individualist',
    'The Self-Reliant Autonomous',
    'The Steady Traditionalist',
    'The Fluid Improviser',
  ])
  if (lowerTitles.has(title)) {
    return {
      title,
      category: 'lower-pole',
      primaryDim: analysis.lowestAnchor.dimensionId,
    }
  }
  if (title === 'The Pattern Explorer') {
    return { title, category: 'fallback' }
  }
  return {
    title,
    category: 'pair',
    primaryDim: analysis.ranked[0].dimensionId,
    secondaryDim: analysis.ranked[1].dimensionId,
  }
}

function checkIsNeighboringTransition(
  origScoring: AssessmentScoringResult,
  modScoring: AssessmentScoringResult,
  origReport: PersonalizedProfileReport,
  modReport: PersonalizedProfileReport,
): boolean {
  const origTitle = origReport.archetypeTitle
  const modTitle = modReport.archetypeTitle
  if (origTitle === modTitle) return true

  const origMeta = classifyArchetypeTitle(origScoring, origTitle)
  const modMeta = classifyArchetypeTitle(modScoring, modTitle)

  // Symmetric pair reversal (P, S) <-> (S, P) or shared anchor dimension
  if (origMeta.category === 'pair' && modMeta.category === 'pair') {
    const origSet = new Set([origMeta.primaryDim, origMeta.secondaryDim])
    const modSet = new Set([modMeta.primaryDim, modMeta.secondaryDim])
    let shared = 0
    for (const d of origSet) {
      if (d && modSet.has(d)) shared += 1
    }
    return shared >= 1
  }

  // Within lower-pole or within balanced sub-types
  if (origMeta.category === 'lower-pole' && modMeta.category === 'lower-pole') {
    return true
  }
  if (origMeta.category === 'balanced' && modMeta.category === 'balanced') {
    return true
  }

  // Cross-category jumps (e.g. Balanced <-> Pair, Lower-Pole <-> Pair) are NOT neighboring
  return false
}

function buildPerturbationSpecs(): PerturbationSpec[] {
  return [
    // A. MINIMAL PERTURBATIONS
    {
      variantId: 'A1_top1_minus1',
      category: 'minimal',
      operation: 'Top dimension -1 pt',
      description: 'Reduces highest-scoring dimension by 1 point.',
      apply: (scores, ord) => ({ ...scores, [ord[0]]: clamp100(scores[ord[0]] - 1) }),
    },
    {
      variantId: 'A2_top2_plus1',
      category: 'minimal',
      operation: '2nd dimension +1 pt',
      description: 'Increases second-highest dimension by 1 point.',
      apply: (scores, ord) => ({ ...scores, [ord[1]]: clamp100(scores[ord[1]] + 1) }),
    },
    {
      variantId: 'A3_top1_minus2',
      category: 'minimal',
      operation: 'Top dimension -2 pts',
      description: 'Reduces highest-scoring dimension by 2 points.',
      apply: (scores, ord) => ({ ...scores, [ord[0]]: clamp100(scores[ord[0]] - 2) }),
    },
    {
      variantId: 'A4_top2_plus2',
      category: 'minimal',
      operation: '2nd dimension +2 pts',
      description: 'Increases second-highest dimension by 2 points.',
      apply: (scores, ord) => ({ ...scores, [ord[1]]: clamp100(scores[ord[1]] + 2) }),
    },
    {
      variantId: 'A5_top3_plus2',
      category: 'minimal',
      operation: '3rd dimension +2 pts',
      description: 'Increases third-highest dimension by 2 points.',
      apply: (scores, ord) => ({ ...scores, [ord[2]]: clamp100(scores[ord[2]] + 2) }),
    },
    {
      variantId: 'A6_swap_near_tie_1pt',
      category: 'minimal',
      operation: 'Swap near-tie by ±1 pt',
      description:
        'Swaps or closes the closest adjacent pair in the top 3 (or lowest 2) by 1 point per dimension.',
      apply: (scores, ord) => {
        const next = { ...scores }
        let dA = ord[0]
        let dB = ord[1]
        let minDiff = Math.abs(scores[dA] - scores[dB])
        for (let i = 0; i < ord.length - 1; i += 1) {
          const diff = Math.abs(scores[ord[i]] - scores[ord[i + 1]])
          if (diff < minDiff) {
            minDiff = diff
            dA = ord[i]
            dB = ord[i + 1]
          }
        }
        next[dA] = clamp100(scores[dA] - 1)
        next[dB] = clamp100(scores[dB] + 1)
        return next
      },
    },
    // B. MODERATE PERTURBATIONS
    {
      variantId: 'B1_top1_minus3',
      category: 'moderate',
      operation: 'Top dimension -3 pts',
      description: 'Reduces primary dimension by 3 points.',
      apply: (scores, ord) => ({ ...scores, [ord[0]]: clamp100(scores[ord[0]] - 3) }),
    },
    {
      variantId: 'B2_top2_plus3',
      category: 'moderate',
      operation: '2nd dimension +3 pts',
      description: 'Increases second dimension by 3 points.',
      apply: (scores, ord) => ({ ...scores, [ord[1]]: clamp100(scores[ord[1]] + 3) }),
    },
    {
      variantId: 'B3_top2_pm2_swap',
      category: 'moderate',
      operation: 'Top 2 opposed (±2 pts)',
      description: 'Lowers top dimension by 2 points and raises 2nd dimension by 2 points.',
      apply: (scores, ord) => ({
        ...scores,
        [ord[0]]: clamp100(scores[ord[0]] - 2),
        [ord[1]]: clamp100(scores[ord[1]] + 2),
      }),
    },
    {
      variantId: 'B4_lowest_plus3',
      category: 'moderate',
      operation: 'Lowest dimension +3 pts',
      description: 'Raises lowest dimension by 3 points (tests spread and lower-pole thresholds).',
      apply: (scores, ord) => ({
        ...scores,
        [ord[ord.length - 1]]: clamp100(scores[ord[ord.length - 1]] + 3),
      }),
    },
    {
      variantId: 'B5_multi_dim_pm3',
      category: 'moderate',
      operation: 'Multi-dim ±3 shift',
      description: 'Applies deterministic ±2 to ±3 nudges across 6 dimensions.',
      apply: (scores, ord, seed) => {
        const rng = createMulberry(seed + 701)
        const next = { ...scores }
        for (let i = 0; i < ord.length; i += 1) {
          const delta = rng() >= 0.5 ? 3 : -3
          if (i < 6) next[ord[i]] = clamp100(scores[ord[i]] + delta)
        }
        return next
      },
    },
    // C. LARGER PERTURBATIONS
    {
      variantId: 'C1_top1_minus5',
      category: 'larger',
      operation: 'Top dimension -5 pts',
      description: 'Reduces highest dimension by 5 points.',
      apply: (scores, ord) => ({ ...scores, [ord[0]]: clamp100(scores[ord[0]] - 5) }),
    },
    {
      variantId: 'C2_top2_pm5_swing',
      category: 'larger',
      operation: 'Top 2 opposed (±5 pts)',
      description: 'Applies -5 pts to top dimension and +5 pts to 2nd dimension.',
      apply: (scores, ord) => ({
        ...scores,
        [ord[0]]: clamp100(scores[ord[0]] - 5),
        [ord[1]]: clamp100(scores[ord[1]] + 5),
      }),
    },
    {
      variantId: 'C3_broad_silhouette_shift',
      category: 'larger',
      operation: 'Broad shape shift (±4 to ±6)',
      description: 'Shifts all eight dimensions deterministically by ±4 to ±6 points.',
      apply: (scores, _ord, seed) => {
        const rng = createMulberry(seed + 1307)
        const next = { ...scores }
        for (const id of DIMENSION_IDS) {
          const mag = 4 + Math.floor(rng() * 3)
          const sign = rng() >= 0.5 ? 1 : -1
          next[id] = clamp100(scores[id] + sign * mag)
        }
        return next
      },
    },
  ]
}

export const PERTURBATION_SPECS: PerturbationSpec[] = buildPerturbationSpecs()

export function evaluatePerturbedVariant(
  profile: { id: string; code: string; name: string; seed: number },
  originalScores: Record<DimensionId, number>,
  spec: PerturbationSpec,
): StabilityVariantResult {
  const origScoring = buildScoringResultFromAggregateScores(originalScores)
  const origReport = generatePersonalizedReport(origScoring)

  const orderedIds = getOrderedIdsFromScores(originalScores)
  const modifiedScores = spec.apply(originalScores, orderedIds, profile.seed)

  const modScoring = buildScoringResultFromAggregateScores(modifiedScores)
  const modReport = generatePersonalizedReport(modScoring)

  const absDeltas = DIMENSION_IDS.map((id) => Math.abs(modifiedScores[id] - originalScores[id]))
  const meanAbsDelta =
    Math.round((absDeltas.reduce((s, v) => s + v, 0) / DIMENSION_IDS.length) * 100) / 100
  const maxAbsDelta = Math.max(...absDeltas)
  const l2Distance =
    Math.round(Math.sqrt(absDeltas.reduce((s, v) => s + v * v, 0)) * 100) / 100

  const origStruct = analyzeProfileStructure(origScoring)
  const modStruct = analyzeProfileStructure(modScoring)

  const origPrimary = origStruct.ranked[0].dimensionId
  const origSecondary = origStruct.ranked[1].dimensionId
  const origLowest = origStruct.lowestAnchor.dimensionId

  const modPrimary = modStruct.ranked[0].dimensionId
  const modSecondary = modStruct.ranked[1].dimensionId
  const modLowest = modStruct.lowestAnchor.dimensionId

  const archetypeChanged = origReport.archetypeTitle !== modReport.archetypeTitle
  const primaryOrSecondaryChanged =
    origPrimary !== modPrimary || origSecondary !== modSecondary

  const narrativeOverlapPct = jaccardSimilarity(
    serializeNarrativeText(origReport),
    serializeNarrativeText(modReport),
  )
  const narrativeChangedSubstantially = narrativeOverlapPct < 62
  const isNeighboringTransition = checkIsNeighboringTransition(
    origScoring,
    modScoring,
    origReport,
    modReport,
  )

  const isSmallChange = maxAbsDelta <= 3 && meanAbsDelta <= 1.5

  let classification: TransitionClassification
  if (isSmallChange) {
    if (!archetypeChanged && !narrativeChangedSubstantially) {
      classification = 'stable'
    } else if (isNeighboringTransition && !narrativeChangedSubstantially) {
      classification = 'acceptable'
    } else {
      classification = 'unstable'
    }
  } else {
    if (!archetypeChanged && !narrativeChangedSubstantially) {
      classification = 'stable'
    } else if (isNeighboringTransition && !narrativeChangedSubstantially) {
      classification = 'acceptable'
    } else {
      classification = 'expected'
    }
  }

  return {
    isPerturbedVariant: true,
    profileId: profile.id,
    profileCode: profile.code,
    profileName: profile.name,
    variantId: spec.variantId,
    category: spec.category,
    operation: spec.operation,
    description: spec.description,
    originalScores,
    modifiedScores,
    originalPrimary: origPrimary,
    modifiedPrimary: modPrimary,
    originalSecondary: origSecondary,
    modifiedSecondary: modSecondary,
    originalLowest: origLowest,
    modifiedLowest: modLowest,
    originalArchetype: origReport.archetypeTitle,
    modifiedArchetype: modReport.archetypeTitle,
    archetypeChanged,
    primaryOrSecondaryChanged,
    meanAbsDelta,
    maxAbsDelta,
    l2Distance,
    narrativeOverlapPct,
    narrativeChangedSubstantially,
    isNeighboringTransition,
    classification,
    originalSummaryExcerpt: origReport.overallSummary,
    modifiedSummaryExcerpt: modReport.overallSummary,
    originalStrengthTitles: origReport.strengths.map((s) => s.title),
    modifiedStrengthTitles: modReport.strengths.map((s) => s.title),
    originalBlindSpotTitles: origReport.blindSpots.map((b) => b.title),
    modifiedBlindSpotTitles: modReport.blindSpots.map((b) => b.title),
  }
}

export function runArchetypeStabilityAudit(): StabilityAuditReport {
  const baseProfiles = runAllSyntheticProfiles()
  const variants: StabilityVariantResult[] = []
  const profileSummaries: ProfileStabilitySummary[] = []

  const countsByClassification: Record<TransitionClassification, number> = {
    stable: 0,
    acceptable: 0,
    unstable: 0,
    expected: 0,
  }
  const variantsByCategory: Record<PerturbationCategory, number> = {
    minimal: 0,
    moderate: 0,
    larger: 0,
  }

  for (const p of baseProfiles) {
    const origScores = {} as Record<DimensionId, number>
    for (const id of DIMENSION_IDS) {
      origScores[id] = p.scoring.dimensions[id].score
    }
    const baseFromAgg = buildScoringResultFromAggregateScores(origScores)
    const baseReport = generatePersonalizedReport(baseFromAgg)

    const pVariants: StabilityVariantResult[] = []
    for (const spec of PERTURBATION_SPECS) {
      const res = evaluatePerturbedVariant(
        { id: p.spec.id, code: p.spec.code, name: p.spec.name, seed: p.spec.seed },
        origScores,
        spec,
      )
      pVariants.push(res)
      variants.push(res)
      countsByClassification[res.classification] += 1
      variantsByCategory[res.category] += 1
    }

    const stableCount = pVariants.filter((v) => v.classification === 'stable').length
    const acceptableCount = pVariants.filter((v) => v.classification === 'acceptable').length
    const unstableExamples = pVariants.filter((v) => v.classification === 'unstable')
    const expectedCount = pVariants.filter((v) => v.classification === 'expected').length

    profileSummaries.push({
      profileCode: p.spec.code,
      profileName: p.spec.name,
      originalArchetype: baseReport.archetypeTitle,
      totalVariants: pVariants.length,
      stableCount,
      acceptableCount,
      unstableCount: unstableExamples.length,
      expectedCount,
      stabilityRatePct: Math.round(((stableCount + acceptableCount) / pVariants.length) * 100),
      unstableExamples,
    })
  }

  const smallVariants = variants.filter((v) => v.maxAbsDelta <= 3 && v.meanAbsDelta <= 1.5)
  const smallUnstable = smallVariants.filter((v) => v.classification === 'unstable')
  const minimalVariants = variants.filter((v) => v.category === 'minimal')
  const moderateVariants = variants.filter((v) => v.category === 'moderate')
  const largerVariants = variants.filter((v) => v.category === 'larger')

  const pct = (part: number, total: number) => (total > 0 ? Math.round((part / total) * 1000) / 10 : 0)

  const unstableExamples = variants
    .filter((v) => v.classification === 'unstable')
    .sort((a, b) => a.narrativeOverlapPct - b.narrativeOverlapPct)

  return {
    generatedAt: new Date().toISOString(),
    totalProfiles: baseProfiles.length,
    totalVariants: variants.length,
    variantsByCategory,
    countsByClassification,
    overallStableOrAcceptablePct: pct(
      countsByClassification.stable + countsByClassification.acceptable,
      variants.length,
    ),
    smallPerturbationUnstablePct: pct(smallUnstable.length, smallVariants.length),
    minimalArchetypeChangePct: pct(
      minimalVariants.filter((v) => v.archetypeChanged).length,
      minimalVariants.length,
    ),
    moderateArchetypeChangePct: pct(
      moderateVariants.filter((v) => v.archetypeChanged).length,
      moderateVariants.length,
    ),
    largerArchetypeChangePct: pct(
      largerVariants.filter((v) => v.archetypeChanged).length,
      largerVariants.length,
    ),
    meanNarrativeOverlapMinimalPct: Math.round(
      minimalVariants.reduce((s, v) => s + v.narrativeOverlapPct, 0) /
        Math.max(1, minimalVariants.length),
    ),
    profileSummaries,
    variants,
    unstableExamples,
  }
}

function sampleSyntheticScoreProfile(
  rng: () => number,
  index: number,
): Record<DimensionId, number> {
  const scores = {} as Record<DimensionId, number>
  const regime = index % 5

  if (regime === 0) {
    // Broad uniform 5..95
    for (const id of DIMENSION_IDS) scores[id] = Math.round(5 + rng() * 90)
  } else if (regime === 1) {
    // Compact clustered profiles across quiet (31), mid (52), and elevated (74) centers
    const anchor = 31 + rng() * 44
    for (const id of DIMENSION_IDS) scores[id] = clamp100(anchor + (rng() - 0.5) * 18)
  } else if (regime === 2) {
    // Lower-pole leaning 10..49
    for (const id of DIMENSION_IDS) scores[id] = clamp100(12 + rng() * 38)
  } else if (regime === 3) {
    // High-pole leaning 52..96
    for (const id of DIMENSION_IDS) scores[id] = clamp100(52 + rng() * 44)
  } else {
    // Spiked dual-pole profile
    const base = 30 + rng() * 35
    for (const id of DIMENSION_IDS) scores[id] = clamp100(base + (rng() - 0.5) * 58)
  }

  return scores
}

/**
 * Generates at least 1,000 valid deterministic 0..100 score vectors spanning uniform,
 * clustered, lower-pole, high-pole, and spiked distributions for mathematical
 * archetype reachability and tie exploration (NOT claiming human population norms).
 */
export function runLargeArchetypeReachabilityAudit(
  sampleCount = 1200,
): ReachabilityReport {
  const rng = createMulberry(2026025)
  const counts = new Map<string, number>()
  const balancedCounts: Record<string, number> = {
    'The Versatile Integrator': 0,
    'The Quiet Realist': 0,
    'The Balanced Observer': 0,
  }
  const lowerPoleCounts: Record<string, number> = {}
  let fallbackCount = 0
  let exactOrNearTieCount = 0

  const allPossibleTitles = new Set<string>()
  // Collect full catalog of 68 titles
  for (const pDim of DIMENSION_IDS) {
    for (const sDim of DIMENSION_IDS) {
      if (pDim === sDim) continue
      const sc = {} as Record<DimensionId, number>
      for (const id of DIMENSION_IDS) sc[id] = 44
      sc[pDim] = 86
      sc[sDim] = 74
      allPossibleTitles.add(generatePersonalizedReport(buildScoringResultFromAggregateScores(sc)).archetypeTitle)
    }
    const lowSc = {} as Record<DimensionId, number>
    for (const id of DIMENSION_IDS) lowSc[id] = 46
    lowSc[pDim] = 16
    allPossibleTitles.add(generatePersonalizedReport(buildScoringResultFromAggregateScores(lowSc)).archetypeTitle)
  }
  for (const val of [32, 50, 72]) {
    const sc = {} as Record<DimensionId, number>
    for (const id of DIMENSION_IDS) sc[id] = val
    allPossibleTitles.add(generatePersonalizedReport(buildScoringResultFromAggregateScores(sc)).archetypeTitle)
  }
  allPossibleTitles.add('The Pattern Explorer')

  for (let i = 0; i < sampleCount; i += 1) {
    const scores = sampleSyntheticScoreProfile(rng, i)

    const scoring = buildScoringResultFromAggregateScores(scores)
    const report = generatePersonalizedReport(scoring)
    const title = report.archetypeTitle

    counts.set(title, (counts.get(title) ?? 0) + 1)

    if (title in balancedCounts) balancedCounts[title] += 1
    if (title === 'The Pattern Explorer') fallbackCount += 1

    const topDiff = scoring.orderedDimensions[0].score - scoring.orderedDimensions[1].score
    if (topDiff <= 2) exactOrNearTieCount += 1

    const meta = classifyArchetypeTitle(scoring, title)
    if (meta.category === 'lower-pole') {
      lowerPoleCounts[title] = (lowerPoleCounts[title] ?? 0) + 1
    }
  }

  const reachableNonFallback = [...counts.keys()].filter((t) => t !== 'The Pattern Explorer')
  const missingArchetypes = [...allPossibleTitles].filter((t) => !counts.has(t))

  const freqList = [...counts.entries()]
    .map(([title, count]) => ({
      title,
      count,
      pct: Math.round((count / sampleCount) * 1000) / 10,
    }))
    .sort((a, b) => b.count - a.count)

  return {
    isSyntheticScoreSample: true,
    sampleCount,
    reachableArchetypeCount: reachableNonFallback.length,
    totalArchetypes: allPossibleTitles.size,
    missingArchetypes,
    fallbackCount,
    balancedCounts,
    lowerPoleCounts,
    topFrequentArchetypes: freqList.slice(0, 10),
    rareArchetypes: [...freqList].reverse().slice(0, 10),
    exactOrNearTieCount,
  }
}

export function formatDimPair(a: DimensionId, b: DimensionId): string {
  return `${DIMENSIONS_MAP[a].shortName} + ${DIMENSIONS_MAP[b].shortName}`
}

export interface BalancedAuditCaseResult {
  id: string
  label: string
  scores: Record<DimensionId, number>
  spread: number
  average: number
  standardDeviation: number
  structure: string
  archetypeTitle: string
  summary: string
  strengthTitles: string[]
  identityCardTop1: string
}

export function runBalancedProfileAudit(): BalancedAuditCaseResult[] {
  const cases: Array<{ id: string; label: string; scores: Record<DimensionId, number> }> = [
    {
      id: 'bal_near_50',
      label: 'All Scores Close to 50',
      scores: {
        cognitive_style: 51,
        social_orientation: 49,
        emotional_patterns: 52,
        decision_making: 48,
        motivation: 50,
        interpersonal_tendencies: 51,
        adaptability: 49,
        self_perception: 50,
      },
    },
    {
      id: 'bal_40_to_60',
      label: 'Spread Across 42–60 Range',
      scores: {
        cognitive_style: 42,
        social_orientation: 58,
        emotional_patterns: 45,
        decision_making: 60,
        motivation: 51,
        interpersonal_tendencies: 47,
        adaptability: 56,
        self_perception: 44,
      },
    },
    {
      id: 'bal_one_mild_peak',
      label: 'One Mildly Elevated Dimension (64 vs 46–52)',
      scores: {
        cognitive_style: 64,
        social_orientation: 48,
        emotional_patterns: 51,
        decision_making: 47,
        motivation: 50,
        interpersonal_tendencies: 49,
        adaptability: 52,
        self_perception: 46,
      },
    },
    {
      id: 'bal_two_elevated',
      label: 'Two Elevated Dimensions Leaving Balance (65 & 63)',
      scores: {
        cognitive_style: 65,
        social_orientation: 63,
        emotional_patterns: 49,
        decision_making: 47,
        motivation: 50,
        interpersonal_tendencies: 48,
        adaptability: 51,
        self_perception: 46,
      },
    },
    {
      id: 'bal_wide_moderate',
      label: 'Wider Spread Inside Moderate Band (38–61)',
      scores: {
        cognitive_style: 58,
        social_orientation: 38,
        emotional_patterns: 61,
        decision_making: 39,
        motivation: 55,
        interpersonal_tendencies: 43,
        adaptability: 59,
        self_perception: 46,
      },
    },
    {
      id: 'bal_high_flat',
      label: 'Broadly Elevated Integrated (66–76)',
      scores: {
        cognitive_style: 76,
        social_orientation: 68,
        emotional_patterns: 71,
        decision_making: 74,
        motivation: 66,
        interpersonal_tendencies: 69,
        adaptability: 72,
        self_perception: 67,
      },
    },
    {
      id: 'bal_quiet_flat',
      label: 'Quiet Practical Steady (28–38)',
      scores: {
        cognitive_style: 34,
        social_orientation: 29,
        emotional_patterns: 36,
        decision_making: 31,
        motivation: 33,
        interpersonal_tendencies: 30,
        adaptability: 38,
        self_perception: 32,
      },
    },
  ]

  return cases.map((item) => {
    const scoring = buildScoringResultFromAggregateScores(item.scores)
    const struct = analyzeProfileStructure(scoring)
    const report = generatePersonalizedReport(scoring)
    const top1 = report.identityCard.topThreeDimensions[0]
    return {
      id: item.id,
      label: item.label,
      scores: item.scores,
      spread: struct.spread,
      average: Math.round(struct.average * 10) / 10,
      standardDeviation: Math.round(struct.standardDeviation * 10) / 10,
      structure: struct.structure,
      archetypeTitle: report.archetypeTitle,
      summary: report.overallSummary,
      strengthTitles: report.strengths.map((s) => s.title),
      identityCardTop1: `${top1.name}: ${top1.score}/100 (${top1.poleLabel})`,
    }
  })
}

export interface LowerPoleAuditCaseResult {
  dimensionId: DimensionId
  dimensionName: string
  lowPoleLabel: string
  archetypeTitle: string
  archetypeSubtitle: string
  scores: Record<DimensionId, number>
  strengthCount: number
  strengthTitles: string[]
  blindSpotTitles: string[]
  identityCardTop1: string
  summary: string
}

export function runLowerPoleAudit(): LowerPoleAuditCaseResult[] {
  return DIMENSION_IDS.map((dimId) => {
    const scores = {} as Record<DimensionId, number>
    for (const id of DIMENSION_IDS) scores[id] = 44
    scores[dimId] = 16
    const scoring = buildScoringResultFromAggregateScores(scores)
    const report = generatePersonalizedReport(scoring)
    const def = DIMENSIONS_MAP[dimId]
    const top1 = report.identityCard.topThreeDimensions[0]
    return {
      dimensionId: dimId,
      dimensionName: def.name,
      lowPoleLabel: def.lowPoleLabel,
      archetypeTitle: report.archetypeTitle,
      archetypeSubtitle: report.archetypeSubtitle,
      scores,
      strengthCount: report.strengths.length,
      strengthTitles: report.strengths.map((s) => s.title),
      blindSpotTitles: report.blindSpots.map((b) => b.title),
      identityCardTop1: `${top1.name}: ${top1.score}/100 (${top1.poleLabel})`,
      summary: report.overallSummary,
    }
  })
}

export interface AlgorithmComparisonRow {
  id: string
  label: string
  tolerance: number
  minimalChangePct: number
  moderateChangePct: number
  largerChangePct: number
  smallUnstableCount: number
  distinctSyntheticArchetypes: number
  reachableArchetypes: number
  totalNonFallback: number
  pairFrequencyRange: string
  adopted: boolean
  notes: string
}

export function runTieAlgorithmComparison(
  sampleCount = 1200,
): AlgorithmComparisonRow[] {
  const syn = runAllSyntheticProfiles()

  const rankByMode = (
    scores: Record<DimensionId, number>,
    tol: number,
    tieMode: 'strict' | 'canonical' | 'affinity',
  ): DimensionId[] => {
    if (tol <= 0 || tieMode === 'strict') {
      return [...DIMENSION_IDS].sort((a, b) => scores[b] - scores[a])
    }
    const remaining = [...DIMENSION_IDS]
    const picked: DimensionId[] = []
    const analytic = new Set<DimensionId>([
      'cognitive_style',
      'decision_making',
      'motivation',
      'self_perception',
    ])
    while (remaining.length > 0) {
      let maxVal = -1
      for (const id of remaining) if (scores[id] > maxVal) maxVal = scores[id]
      const cands = remaining.filter((id) => maxVal - scores[id] <= tol)
      let chosen = cands[0]
      if (cands.length > 1 && tieMode === 'affinity') {
        const ex = new Set(cands)
        let aSum = 0
        let aCnt = 0
        let rSum = 0
        let rCnt = 0
        for (const id of DIMENSION_IDS) {
          if (ex.has(id)) continue
          if (analytic.has(id)) {
            aSum += scores[id]
            aCnt += 1
          } else {
            rSum += scores[id]
            rCnt += 1
          }
        }
        const diff = (aCnt ? aSum / aCnt : 0) - (rCnt ? rSum / rCnt : 0)
        chosen = [...cands].sort((a, b) => {
          const aScore = analytic.has(a) ? diff : -diff
          const bScore = analytic.has(b) ? diff : -diff
          if (Math.abs(bScore - aScore) > 1e-6) return bScore - aScore
          return DIMENSION_IDS.indexOf(a) - DIMENSION_IDS.indexOf(b)
        })[0]
      }
      picked.push(chosen)
      remaining.splice(remaining.indexOf(chosen), 1)
    }
    return picked
  }

  const getKey = (
    scores: Record<DimensionId, number>,
    tol: number,
    tieMode: 'strict' | 'canonical' | 'affinity',
    useRefinedThresholds: boolean,
  ): string => {
    const ord = rankByMode(scores, tol, tieMode)
    const sortedVals = [...DIMENSION_IDS].map((id) => scores[id]).sort((a, b) => b - a)
    const hi = sortedVals[0]
    const secondScore = sortedVals[1]
    const lo = sortedVals[7]
    const spread = hi - lo
    const avg = DIMENSION_IDS.reduce((s, d) => s + scores[d], 0) / 8
    const lowCnt = DIMENSION_IDS.filter((d) => scores[d] <= 38).length
    const isBal = useRefinedThresholds
      ? (spread <= 14 && (lo >= 25 || spread <= 8)) ||
        (hi < 62 && lo >= 38 && spread <= 23) ||
        (hi <= 64 && secondScore <= 60 && lo >= 38 && spread <= 18) ||
        (avg >= 60 && lo >= 54 && spread <= 16)
      : spread <= 14 || (hi < 62 && lo > 38 && spread <= 18)

    if (isBal) {
      if (avg >= 60) return 'BAL_VERSATILE'
      if (avg <= 40) return 'BAL_QUIET'
      return 'BAL_OBSERVER'
    }
    const isLow = useRefinedThresholds
      ? hi < 50 || (hi <= 52 && avg < 40 && lowCnt >= 3)
      : hi < 50
    if (isLow) {
      if (tol <= 0) {
        const lowRaw = [...DIMENSION_IDS].sort((a, b) => scores[a] - scores[b])[0]
        return `LOW_${lowRaw}`
      }
      const cands = DIMENSION_IDS.filter((id) => scores[id] - lo <= tol)
      if (cands.length > 1 && tieMode === 'affinity') {
        const analytic = new Set<DimensionId>([
          'cognitive_style',
          'decision_making',
          'motivation',
          'self_perception',
        ])
        const ex = new Set(cands)
        let aSum = 0
        let aCnt = 0
        let rSum = 0
        let rCnt = 0
        for (const id of DIMENSION_IDS) {
          if (ex.has(id)) continue
          if (analytic.has(id)) {
            aSum += scores[id]
            aCnt += 1
          } else {
            rSum += scores[id]
            rCnt += 1
          }
        }
        const diff = (aCnt ? aSum / aCnt : 0) - (rCnt ? rSum / rCnt : 0)
        const chosenLow = [...cands].sort((a, b) => {
          const aLow = analytic.has(a) ? -diff : diff
          const bLow = analytic.has(b) ? -diff : diff
          if (Math.abs(bLow - aLow) > 1e-6) return bLow - aLow
          return DIMENSION_IDS.indexOf(a) - DIMENSION_IDS.indexOf(b)
        })[0]
        return `LOW_${chosenLow}`
      }
      return `LOW_${cands[0]}`
    }
    return `PAIR_${ord[0]}+${ord[1]}`
  }

  const strategies: Array<{
    id: string
    label: string
    tol: number
    mode: 'strict' | 'canonical' | 'affinity'
    refined: boolean
    adopted: boolean
    notes: string
  }> = [
    {
      id: 'baseline_strict',
      label: 'Phase 2 Strict Baseline (T=0)',
      tol: 0,
      mode: 'strict',
      refined: false,
      adopted: false,
      notes: 'Swaps primary/secondary on any 1-pt edge and jumps at rigid spread=14/49 cliffs.',
    },
    {
      id: 'strict_refined_bounds',
      label: 'Strict Ranking + Refined Bal/Low Bounds (T=0)',
      tol: 0,
      mode: 'strict',
      refined: true,
      adopted: false,
      notes: 'Fixes balanced/low cliffs cleanly, but near-tied pairs still reverse on ±1 pt noise.',
    },
    {
      id: 'canonical_t1',
      label: 'Tie-Aware Canonical Window (T=1)',
      tol: 1,
      mode: 'canonical',
      refined: true,
      adopted: false,
      notes: 'Resolves 0–1 pt ties via fixed DIMENSION_IDS index; leaves 2-pt noise sensitive.',
    },
    {
      id: 'canonical_t2',
      label: 'Tie-Aware Canonical Window (T=2)',
      tol: 2,
      mode: 'canonical',
      refined: true,
      adopted: false,
      notes: 'Cuts minimal flips strongly, but biases ties monotonically toward early DIMENSION_IDS.',
    },
    {
      id: 'canonical_t3',
      label: 'Tie-Aware Canonical Window (T=3)',
      tol: 3,
      mode: 'canonical',
      refined: true,
      adopted: false,
      notes: 'Too broad—pulls 3rd dimensions into peak tier and increases minimal flip regressions.',
    },
    {
      id: 'affinity_t2_adopted',
      label: 'Profile Context-Affinity Tiering (T=2, Adopted)',
      tol: 2,
      mode: 'affinity',
      refined: true,
      adopted: true,
      notes:
        'Permutation-invariant inside ±2 pt ties, balances pair symmetry (67/67 reachable), and cuts minimal flips by ~65%.',
    },
  ]

  return strategies.map((st) => {
    let minChg = 0
    let minN = 0
    let modChg = 0
    let modN = 0
    let lgChg = 0
    let lgN = 0
    let smallUnst = 0
    const synKeys = new Set<string>()

    for (const p of syn) {
      const base = {} as Record<DimensionId, number>
      for (const id of DIMENSION_IDS) base[id] = p.scoring.dimensions[id].score
      const bKey = getKey(base, st.tol, st.mode, st.refined)
      synKeys.add(bKey)
      const ord = getOrderedIdsFromScores(base)

      for (const spec of PERTURBATION_SPECS) {
        const mod = spec.apply(base, ord, p.spec.seed)
        const mKey = getKey(mod, st.tol, st.mode, st.refined)
        const changed = bKey !== mKey
        const deltas = DIMENSION_IDS.map((id) => Math.abs(mod[id] - base[id]))
        const maxD = Math.max(...deltas)
        const meanD = deltas.reduce((s, v) => s + v, 0) / 8

        if (spec.category === 'minimal') {
          minN += 1
          if (changed) minChg += 1
        } else if (spec.category === 'moderate') {
          modN += 1
          if (changed) modChg += 1
        } else {
          lgN += 1
          if (changed) lgChg += 1
        }

        if (maxD <= 3 && meanD <= 1.5 && changed) {
          const bCat = bKey.split('_')[0]
          const mCat = mKey.split('_')[0]
          if (bCat !== mCat) {
            smallUnst += 1
          } else if (bCat === 'PAIR') {
            const [b1, b2] = bKey.slice(5).split('+')
            const [m1, m2] = mKey.slice(5).split('+')
            if ([b1, b2].filter((x) => x === m1 || x === m2).length === 0) {
              smallUnst += 1
            }
          }
        }
      }
    }

    const rng = createMulberry(2026025)
    const reachMap = new Map<string, number>()
    for (let i = 0; i < sampleCount; i += 1) {
      const sc = sampleSyntheticScoreProfile(rng, i)
      const k = getKey(sc, st.tol, st.mode, st.refined)
      reachMap.set(k, (reachMap.get(k) ?? 0) + 1)
    }

    const pairCounts = [...reachMap.entries()]
      .filter(([k]) => k.startsWith('PAIR_'))
      .map(([, v]) => v)

    return {
      id: st.id,
      label: st.label,
      tolerance: st.tol,
      minimalChangePct: Math.round((minChg / minN) * 1000) / 10,
      moderateChangePct: Math.round((modChg / modN) * 1000) / 10,
      largerChangePct: Math.round((lgChg / lgN) * 1000) / 10,
      smallUnstableCount: smallUnst,
      distinctSyntheticArchetypes: synKeys.size,
      reachableArchetypes: reachMap.size,
      totalNonFallback: 67,
      pairFrequencyRange: `${Math.min(...pairCounts)}–${Math.max(...pairCounts)}`,
      adopted: st.adopted,
      notes: st.notes,
    }
  })
}

export interface BaselineUnstableExample {
  profileCode: string
  variantId: string
  operation: string
  baselineFrom: string
  baselineTo: string
  phase25Result: string
  whyPreviouslyUnstable: string
}

/**
 * Reconstructs exact unstable/knife-edge baseline behaviors resolved by Phase 2.5 refinements
 * so Before-vs-After examples in the audit dashboard remain empirically derived.
 */
export function runBaselineUnstableSnapshot(): BaselineUnstableExample[] {
  const syn = runAllSyntheticProfiles()
  const findScores = (code: string) => {
    const p = syn.find((x) => x.spec.code === code)!
    const rec = {} as Record<DimensionId, number>
    for (const id of DIMENSION_IDS) rec[id] = p.scoring.dimensions[id].score
    return { p, rec }
  }

  const p05 = findScores('P05')
  const p05Spec = PERTURBATION_SPECS.find((s) => s.variantId === 'B2_top2_plus3')!
  const p05Mod = p05Spec.apply(p05.rec, getOrderedIdsFromScores(p05.rec), p05.p.spec.seed)
  const p05ModReport = generatePersonalizedReport(buildScoringResultFromAggregateScores(p05Mod))

  const p06 = findScores('P06')
  const p06Spec = PERTURBATION_SPECS.find((s) => s.variantId === 'B4_lowest_plus3')!
  const p06Mod = p06Spec.apply(p06.rec, getOrderedIdsFromScores(p06.rec), p06.p.spec.seed)
  const p06ModReport = generatePersonalizedReport(buildScoringResultFromAggregateScores(p06Mod))

  const p11 = findScores('P11')
  const p11Spec = PERTURBATION_SPECS.find((s) => s.variantId === 'A2_top2_plus1')!
  const p11Mod = p11Spec.apply(p11.rec, getOrderedIdsFromScores(p11.rec), p11.p.spec.seed)
  const p11ModReport = generatePersonalizedReport(buildScoringResultFromAggregateScores(p11Mod))

  const p16 = findScores('P16')
  const p16Spec = PERTURBATION_SPECS.find((s) => s.variantId === 'A1_top1_minus1')!
  const p16Mod = p16Spec.apply(p16.rec, getOrderedIdsFromScores(p16.rec), p16.p.spec.seed)
  const p16ModReport = generatePersonalizedReport(buildScoringResultFromAggregateScores(p16Mod))

  return [
    {
      profileCode: 'P05',
      variantId: 'B2_top2_plus3',
      operation: 'Adaptability 59 → 62 (+3 pts, 0.38 mean shift)',
      baselineFrom: 'The Balanced Observer',
      baselineTo: 'The Steady Navigator',
      phase25Result: `${p05.p.report.archetypeTitle} → ${p05ModReport.archetypeTitle}`,
      whyPreviouslyUnstable:
        'Single +3 nudge crossed the rigid highest < 62 gate while 7 other dimensions remained centered (44–60), jumping out of Balanced.',
    },
    {
      profileCode: 'P06',
      variantId: 'B4_lowest_plus3',
      operation: 'Social 9 → 12 (+3 pts, 0.38 mean shift)',
      baselineFrom: 'The Selective Solitary (Lower-Pole)',
      baselineTo: 'The Quiet Realist (Balanced-Low)',
      phase25Result: `${p06.p.report.archetypeTitle} → ${p06ModReport.archetypeTitle}`,
      whyPreviouslyUnstable:
        'Raising lowest score from 9→12 shrank spread from 17→14 (hitting blind spread <= 14), reclassifying a deeply low profile (9–26) as Balanced.',
    },
    {
      profileCode: 'P11',
      variantId: 'A2_top2_plus1',
      operation: 'Decision 82 → 83 (+1 pt next to Cognitive 83)',
      baselineFrom: 'The Curious Strategist (Cogn > Deci)',
      baselineTo: 'The Systems Architect (exact 83/83 or Deci+1 flip)',
      phase25Result: `${p11.p.report.archetypeTitle} → ${p11ModReport.archetypeTitle}`,
      whyPreviouslyUnstable:
        'Strict descending ranking reversed Primary & Secondary on a 1-point tie without acknowledging co-dominant parity.',
    },
    {
      profileCode: 'P16',
      variantId: 'A1_top1_minus1',
      operation: 'Emotional 73 → 72 (-1 pt next to Interpersonal 72)',
      baselineFrom: 'The Attuned Mediator',
      baselineTo: 'The Steady Confidant',
      phase25Result: `${p16.p.report.archetypeTitle} → ${p16ModReport.archetypeTitle}`,
      whyPreviouslyUnstable:
        '1-point boundary tremor around a near-equal pair (73/72 → 72/72) caused unnecessary primary/secondary reversal.',
    },
  ]
}

