import { DIMENSIONS, DIMENSIONS_MAP } from '../data/dimensions.ts'
import { ASSESSMENT_QUESTIONS, CONSISTENCY_PAIRS } from '../data/questions.ts'
import { generatePersonalizedReport } from './interpretation.ts'
import { getChoiceNormalizedValueForDimension, resolveChoice } from './scoring.ts'
import { runAllSyntheticProfiles, type SyntheticProfileResult } from './syntheticLab.ts'
import { DIMENSION_IDS, type DimensionId } from '../types/assessment.ts'
import { buildScoringResultFromAggregateScores } from '../utils/share.ts'

export interface PairwiseComparisonMetric {
  idA: string
  codeA: string
  nameA: string
  idB: string
  codeB: string
  nameB: string
  dimensionDistance: number
  sameArchetype: boolean
  summaryOverlapPct: number
  strengthsOverlapPct: number
  blindSpotsOverlapPct: number
  recommendationsOverlapPct: number
  overallTextOverlapPct: number
  flag: 'normal' | 'false-similarity' | 'false-differentiation'
}

export interface ArchetypeAuditRow {
  id: string
  title: string
  category: 'pair' | 'lower-pole' | 'balanced' | 'fallback'
  primaryDim?: DimensionId
  secondaryDim?: DimensionId
  subtitle: string
  reachableBySyntheticOrTargetedTest: boolean
  triggeredBySyntheticCodes: string[]
  triggerRule: string
  notes: string
}

export interface EvidenceAuditFailure {
  profileCode: string
  section: string
  itemTitle: string
  questionId: string
  order: number
  issue: string
}

function tokenize(text: string): Set<string> {
  const stopWords = new Set([
    'your',
    'that',
    'with',
    'this',
    'from',
    'when',
    'more',
    'than',
    'they',
    'them',
    'what',
    'about',
    'into',
    'have',
    'may',
    'tend',
    'you',
    'and',
    'the',
    'for',
    'are',
    'while',
    'often',
    'can',
    'responses',
    'suggest',
  ])
  return new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 4 && !stopWords.has(w)),
  )
}

export function jaccardSimilarity(textA: string, textB: string): number {
  const a = tokenize(textA)
  const b = tokenize(textB)
  if (a.size === 0 && b.size === 0) return 100
  if (a.size === 0 || b.size === 0) return 0
  let intersection = 0
  for (const token of a) {
    if (b.has(token)) intersection += 1
  }
  const union = a.size + b.size - intersection
  return union > 0 ? Math.round((intersection / union) * 100) : 0
}

export function computePairwiseComparisons(
  profiles: SyntheticProfileResult[],
): PairwiseComparisonMetric[] {
  const metrics: PairwiseComparisonMetric[] = []

  for (let i = 0; i < profiles.length; i += 1) {
    for (let j = i + 1; j < profiles.length; j += 1) {
      const a = profiles[i]
      const b = profiles[j]

      const absSum = DIMENSION_IDS.reduce(
        (sum, id) => sum + Math.abs(a.scoring.dimensions[id].score - b.scoring.dimensions[id].score),
        0,
      )
      const dimensionDistance = Math.round((absSum / DIMENSION_IDS.length) * 10) / 10

      const summaryOverlapPct = jaccardSimilarity(a.report.overallSummary, b.report.overallSummary)
      const strengthsOverlapPct = jaccardSimilarity(
        a.report.strengths.map((s) => `${s.title} ${s.detail}`).join(' '),
        b.report.strengths.map((s) => `${s.title} ${s.detail}`).join(' '),
      )
      const blindSpotsOverlapPct = jaccardSimilarity(
        a.report.blindSpots.map((s) => `${s.title} ${s.detail}`).join(' '),
        b.report.blindSpots.map((s) => `${s.title} ${s.detail}`).join(' '),
      )
      const recommendationsOverlapPct = jaccardSimilarity(
        a.report.developmentSuggestions.map((s) => `${s.title} ${s.action}`).join(' '),
        b.report.developmentSuggestions.map((s) => `${s.title} ${s.action}`).join(' '),
      )

      const overallTextOverlapPct = Math.round(
        (summaryOverlapPct +
          strengthsOverlapPct +
          blindSpotsOverlapPct +
          recommendationsOverlapPct) /
          4,
      )

      const sameArchetype = a.report.archetypeTitle === b.report.archetypeTitle

      const maxSingleDimGap = Math.max(
        ...DIMENSION_IDS.map((id) =>
          Math.abs(a.scoring.dimensions[id].score - b.scoring.dimensions[id].score),
        ),
      )

      let flag: PairwiseComparisonMetric['flag'] = 'normal'
      if (dimensionDistance >= 20 && overallTextOverlapPct >= 55) {
        flag = 'false-similarity'
      } else if (
        dimensionDistance <= 10 &&
        maxSingleDimGap <= 18 &&
        !sameArchetype &&
        overallTextOverlapPct < 30
      ) {
        flag = 'false-differentiation'
      }

      metrics.push({
        idA: a.spec.id,
        codeA: a.spec.code,
        nameA: a.spec.name,
        idB: b.spec.id,
        codeB: b.spec.code,
        nameB: b.spec.name,
        dimensionDistance,
        sameArchetype,
        summaryOverlapPct,
        strengthsOverlapPct,
        blindSpotsOverlapPct,
        recommendationsOverlapPct,
        overallTextOverlapPct,
        flag,
      })
    }
  }

  return metrics
}

export function auditAll68Archetypes(
  syntheticProfiles: SyntheticProfileResult[],
): ArchetypeAuditRow[] {
  const rows: ArchetypeAuditRow[] = []
  const byTitleSynthetic = new Map<string, string[]>()

  for (const p of syntheticProfiles) {
    const list = byTitleSynthetic.get(p.report.archetypeTitle) ?? []
    list.push(p.spec.code)
    byTitleSynthetic.set(p.report.archetypeTitle, list)
  }

  // Test reachability of every 56 primary-secondary pair using targeted aggregate profiles
  for (const pDim of DIMENSION_IDS) {
    for (const sDim of DIMENSION_IDS) {
      if (pDim === sDim) continue
      const scores = {} as Record<DimensionId, number>
      for (const id of DIMENSION_IDS) scores[id] = 44
      scores[pDim] = 86
      scores[sDim] = 74
      const simScoring = buildScoringResultFromAggregateScores(scores)
      const simReport = generatePersonalizedReport(simScoring)
      rows.push({
        id: `pair_${pDim}_${sDim}`,
        title: simReport.archetypeTitle,
        category: 'pair',
        primaryDim: pDim,
        secondaryDim: sDim,
        subtitle: simReport.archetypeSubtitle,
        reachableBySyntheticOrTargetedTest: true,
        triggeredBySyntheticCodes: byTitleSynthetic.get(simReport.archetypeTitle) ?? [],
        triggerRule: `Primary: ${DIMENSIONS_MAP[pDim].name} (>=50, highest) + Secondary: ${DIMENSIONS_MAP[sDim].name} (2nd highest), spread > 14`,
        notes: 'Reachable via clean primary+secondary ordering.',
      })
    }
  }

  // Test all 8 lower-pole archetypes (all scores < 50, spread > 14, distinct lowest pole)
  for (const lowDim of DIMENSION_IDS) {
    const scores = {} as Record<DimensionId, number>
    for (const id of DIMENSION_IDS) scores[id] = 46
    scores[lowDim] = 16
    const simScoring = buildScoringResultFromAggregateScores(scores)
    const simReport = generatePersonalizedReport(simScoring)
    rows.push({
      id: `lower_${lowDim}`,
      title: simReport.archetypeTitle,
      category: 'lower-pole',
      primaryDim: lowDim,
      subtitle: simReport.archetypeSubtitle,
      reachableBySyntheticOrTargetedTest: simReport.archetypeTitle !== '',
      triggeredBySyntheticCodes: byTitleSynthetic.get(simReport.archetypeTitle) ?? [],
      triggerRule: `All dimensions < 50, spread > 14, lowest dimension: ${DIMENSIONS_MAP[lowDim].name}`,
      notes: 'Reachable when profile leans grounded/low across all dimensions.',
    })
  }

  // 3 Balanced / flat archetypes
  const flatConfigs: Array<{ id: string; score: number; rule: string }> = [
    { id: 'balanced_high', score: 72, rule: 'Spread <= 14 & average >= 60' },
    { id: 'balanced_low', score: 32, rule: 'Spread <= 14 & average <= 40' },
    { id: 'balanced_mid', score: 50, rule: 'Spread <= 14 & 40 < average < 60' },
  ]
  for (const cfg of flatConfigs) {
    const scores = {} as Record<DimensionId, number>
    for (const id of DIMENSION_IDS) scores[id] = cfg.score
    const simScoring = buildScoringResultFromAggregateScores(scores)
    const simReport = generatePersonalizedReport(simScoring)
    rows.push({
      id: cfg.id,
      title: simReport.archetypeTitle,
      category: 'balanced',
      subtitle: simReport.archetypeSubtitle,
      reachableBySyntheticOrTargetedTest: true,
      triggeredBySyntheticCodes: byTitleSynthetic.get(simReport.archetypeTitle) ?? [],
      triggerRule: cfg.rule,
      notes: 'Flat/balanced profile archetype.',
    })
  }

  rows.push({
    id: 'fallback',
    title: 'The Pattern Explorer',
    category: 'fallback',
    subtitle: 'Combines distinct situational preferences across thought, feeling, and action.',
    reachableBySyntheticOrTargetedTest: false,
    triggeredBySyntheticCodes: [],
    triggerRule: 'Fallback only if ARCHETYPE_MATRIX pair missing (unreachable under valid 8-dim ordering)',
    notes: 'Defensive safety fallback; all 56 ordered pairs exist in ARCHETYPE_MATRIX.',
  })

  return rows
}

export function auditEvidenceIntegrity(profiles: SyntheticProfileResult[]): EvidenceAuditFailure[] {
  const failures: EvidenceAuditFailure[] = []
  const questionsById = new Map(ASSESSMENT_QUESTIONS.map((q) => [q.id, q]))

  for (const p of profiles) {
    // Check Paradox evidence: each cited question should NOT just be neutral (0.5) if claiming strong/opposite pull
    for (const paradox of p.report.paradoxes) {
      if (paradox.id === 'paradox_integrated_balance') continue
      for (const ref of paradox.evidence) {
        const q = questionsById.get(ref.questionId)
        const c = q ? resolveChoice(q, p.answers[q.id]) : undefined
        if (!q || !c) {
          failures.push({
            profileCode: p.spec.code,
            section: 'Paradox Engine',
            itemTitle: paradox.title,
            questionId: ref.questionId,
            order: ref.order,
            issue: 'Missing question or unanswered choice cited as evidence.',
          })
          continue
        }
        const val = getChoiceNormalizedValueForDimension(q, c, ref.dimensionId)
        if (!val) continue
        const norm = val.obtainedScale / val.maxScale
        // Neutral 0.5 on scale-based agreement/reflection items does not actively support either paradox pole
        if (q.format !== 'situational' && Math.abs(norm - 0.5) < 0.01) {
          failures.push({
            profileCode: p.spec.code,
            section: 'Paradox Engine',
            itemTitle: paradox.title,
            questionId: ref.questionId,
            order: ref.order,
            issue: `Question Q${ref.order} answered Neutral (norm=${norm}) yet cited as active paradox evidence.`,
          })
        }
      }
    }

    // Check repetition between blindSpots and uncomfortableTruths
    const bsTitles = new Set(p.report.blindSpots.map((b) => b.title.toLowerCase()))
    for (const truth of p.report.uncomfortableTruths) {
      const truthWords = tokenize(`${truth.title} ${truth.observation}`)
      for (const bs of p.report.blindSpots) {
        const overlap = jaccardSimilarity(
          `${truth.title} ${truth.observation}`,
          `${bs.title} ${bs.detail}`,
        )
        if (overlap >= 35 || bsTitles.has(truth.title.toLowerCase())) {
          failures.push({
            profileCode: p.spec.code,
            section: 'Report Repetition',
            itemTitle: `${truth.title} vs ${bs.title}`,
            questionId: truth.evidence[0]?.questionId ?? 'n/a',
            order: truth.evidence[0]?.order ?? 0,
            issue: `High conceptual/text overlap (${overlap}%) between Blind Spots and Uncomfortable Truth.`,
          })
        }
      }
      void truthWords
    }
  }

  return failures
}

export function runFullDiagnosticReport() {
  const profiles = runAllSyntheticProfiles()
  const pairwise = computePairwiseComparisons(profiles)
  const archetypeRows = auditAll68Archetypes(profiles)
  const evidenceIssues = auditEvidenceIntegrity(profiles)

  const dimStats = DIMENSION_IDS.map((dimId) => {
    const scores = profiles.map((p) => p.scoring.dimensions[dimId].score)
    const min = Math.min(...scores)
    const max = Math.max(...scores)
    const mean = Math.round((scores.reduce((s, v) => s + v, 0) / scores.length) * 10) / 10
    const primaryCount = ASSESSMENT_QUESTIONS.filter((q) => q.primaryDimension === dimId).length
    const totalCount = ASSESSMENT_QUESTIONS.filter((q) => q.dimensions.includes(dimId)).length
    const totalWeight =
      Math.round(
        ASSESSMENT_QUESTIONS.reduce(
          (sum, q) => sum + (q.scoringWeights[dimId] ?? 0),
          0,
        ) * 10,
      ) / 10
    return {
      id: dimId,
      name: DIMENSIONS_MAP[dimId].name,
      primaryCount,
      totalCount,
      totalWeight,
      syntheticMin: min,
      syntheticMax: max,
      syntheticMean: mean,
    }
  })

  // Check pairwise overlaps summary
  const avgPairwiseTextOverlap = Math.round(
    pairwise.reduce((s, m) => s + m.overallTextOverlapPct, 0) / Math.max(1, pairwise.length),
  )
  const falseSim = pairwise.filter((m) => m.flag === 'false-similarity')
  const falseDiff = pairwise.filter((m) => m.flag === 'false-differentiation')

  const paradoxCounts: Record<string, number> = {}
  for (const p of profiles) {
    for (const px of p.report.paradoxes) {
      paradoxCounts[px.id] = (paradoxCounts[px.id] ?? 0) + 1
    }
  }

  const hiddenPatternCounts: Record<string, number> = {}
  for (const p of profiles) {
    for (const hp of p.report.hiddenPatterns) {
      hiddenPatternCounts[hp.id] = (hiddenPatternCounts[hp.id] ?? 0) + 1
    }
  }

  const distinctArchetypesAcross20 = new Set(profiles.map((p) => p.report.archetypeTitle)).size

  return {
    generatedAt: new Date().toISOString(),
    profiles,
    dimStats,
    pairwise,
    avgPairwiseTextOverlap,
    falseSimCount: falseSim.length,
    falseDiffCount: falseDiff.length,
    archetypeRows,
    distinctArchetypesAcross20,
    evidenceIssues,
    paradoxCounts,
    hiddenPatternCounts,
    consistencyPairCount: CONSISTENCY_PAIRS.length,
    dimensionCount: DIMENSIONS.length,
    questionCount: ASSESSMENT_QUESTIONS.length,
  }
}
