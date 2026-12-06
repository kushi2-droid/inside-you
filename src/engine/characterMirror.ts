import { DIMENSIONS_MAP } from '../data/dimensions.ts'
import {
  ALL_CHARACTERS,
  CHARACTER_CATEGORIES,
  CHARACTER_MIRROR_SCENARIOS,
  type CategoryMatchBundle,
  type CharacterCategory,
  type CharacterMatchReport,
  type CharacterMirrorScenario,
  type CharacterProfile,
  type DimensionConnectionDetail,
  type SimilarityLabel,
} from '../data/characterMirror/index.ts'
import { getScoreBand } from './scoring.ts'
import { runAllSyntheticProfiles } from './syntheticLab.ts'
import {
  DIMENSION_IDS,
  type AssessmentScoringResult,
  type DimensionId,
} from '../types/assessment.ts'

export interface ScoredCharacterCandidate {
  character: CharacterProfile
  coveredDimensions: DimensionId[]
  weightedMad: number
  shapeBonus: number
  alignmentIndex: number
  similarityLabel: SimilarityLabel
  dimensionDiffs: Array<{
    dimensionId: DimensionId
    userScore: number
    characterScore: number
    weight: number
    diff: number
    rationale: string
  }>
}

export interface CharacterMirrorResult {
  matchesByCategory: Record<CharacterCategory, CategoryMatchBundle>
  usedScores: Record<DimensionId, number>
  isRefined: boolean
  answeredScenarioCount: number
}

export interface CharacterMirrorAuditSummary {
  totalCharacters: number
  countsByCategory: Record<CharacterCategory, number>
  completenessIssues: Array<{ characterId: string; characterName: string; issue: string }>
  nearDuplicatePairs: Array<{
    category: CharacterCategory
    charA: string
    charB: string
    weightedDistance: number
  }>
  dimensionCoverageByCategory: Record<CharacterCategory, Record<DimensionId, number>>
  syntheticExamples: Array<{
    profileCode: string
    profileName: string
    archetypeTitle: string
    moviesPrimary: string
    moviesSecondary: string
    moviesContrasting: string | null
    superheroesPrimary: string
    superheroesSecondary: string
    superheroesContrasting: string | null
    mythologyPrimary: string
    mythologySecondary: string
    mythologyContrasting: string | null
    determinismVerified: boolean
  }>
}

function clampScore(val: number): number {
  if (!Number.isFinite(val)) return 0
  return Math.max(0, Math.min(100, Math.round(val)))
}

export function extractScoreMap(scoring: AssessmentScoringResult): Record<DimensionId, number> {
  const map = {} as Record<DimensionId, number>
  for (const dimId of DIMENSION_IDS) {
    map[dimId] = clampScore(scoring.dimensions[dimId]?.score ?? 50)
  }
  return map
}

export function classifySimilarityLabel(alignmentIndex: number): SimilarityLabel {
  if (alignmentIndex >= 78) return 'Strong resemblance'
  if (alignmentIndex >= 64) return 'Noticeable resemblance'
  if (alignmentIndex >= 48) return 'Partial resemblance'
  return 'Interesting contrast'
}

function formatTendencyLabel(dimId: DimensionId, score: number): string {
  const def = DIMENSIONS_MAP[dimId]
  const band = getScoreBand(score)
  if (band === 'higher') return def.highPoleLabel
  if (band === 'lower') return def.lowPoleLabel
  return `Balanced (${def.shortName})`
}

function getEffectiveWeight(char: CharacterProfile, dimId: DimensionId, baseWeight: number): number {
  if (char.dominantDimensions.includes(dimId)) return baseWeight * 1.25
  if (char.secondaryDimensions.includes(dimId)) return baseWeight * 1.1
  return baseWeight
}

export function scoreCharacterCandidate(
  userScores: Record<DimensionId, number>,
  character: CharacterProfile,
): ScoredCharacterCandidate | null {
  const diffs: ScoredCharacterCandidate['dimensionDiffs'] = []
  let weightedDiffSum = 0
  let weightSum = 0

  for (const dimId of DIMENSION_IDS) {
    const anchor = character.dimensionProfile[dimId]
    if (!anchor) continue
    if (!Number.isFinite(anchor.score) || !Number.isFinite(anchor.weight) || anchor.weight <= 0) {
      continue
    }

    const userScore = clampScore(userScores[dimId] ?? 50)
    const charScore = clampScore(anchor.score)
    const effectiveWeight = getEffectiveWeight(character, dimId, anchor.weight)
    const diff = Math.abs(userScore - charScore)

    weightedDiffSum += effectiveWeight * diff
    weightSum += effectiveWeight
    diffs.push({
      dimensionId: dimId,
      userScore,
      characterScore: charScore,
      weight: effectiveWeight,
      diff,
      rationale: anchor.rationale,
    })
  }

  // Honest threshold: require at least 3 validly mapped dimensions before asserting similarity
  if (diffs.length < 3 || weightSum <= 0) {
    return null
  }

  const weightedMad = weightedDiffSum / weightSum

  // Weighted shape correlation across shared dimensions rewards matching peaks & dips
  const userMean = diffs.reduce((s, d) => s + d.userScore * d.weight, 0) / weightSum
  const charMean = diffs.reduce((s, d) => s + d.characterScore * d.weight, 0) / weightSum
  let num = 0
  let denU = 0
  let denC = 0
  for (const d of diffs) {
    const uDev = d.userScore - userMean
    const cDev = d.characterScore - charMean
    num += d.weight * uDev * cDev
    denU += d.weight * uDev * uDev
    denC += d.weight * cDev * cDev
  }
  const corr = denU > 1e-6 && denC > 1e-6 ? num / Math.sqrt(denU * denC) : 0
  const shapeBonus = corr * 6

  const alignmentIndex = clampScore(100 - weightedMad + shapeBonus)

  return {
    character,
    coveredDimensions: diffs.map((d) => d.dimensionId),
    weightedMad: Math.round(weightedMad * 100) / 100,
    shapeBonus: Math.round(shapeBonus * 100) / 100,
    alignmentIndex,
    similarityLabel: classifySimilarityLabel(alignmentIndex),
    dimensionDiffs: diffs,
  }
}

function measureInterCharacterDistance(a: CharacterProfile, b: CharacterProfile): number {
  let diffSum = 0
  let weightSum = 0
  for (const dimId of DIMENSION_IDS) {
    const anchorA = a.dimensionProfile[dimId]
    const anchorB = b.dimensionProfile[dimId]
    if (!anchorA || !anchorB) continue
    const w = (anchorA.weight + anchorB.weight) / 2
    diffSum += w * Math.abs(anchorA.score - anchorB.score)
    weightSum += w
  }
  return weightSum > 0 ? Math.round((diffSum / weightSum) * 10) / 10 : 100
}

export function buildCharacterMatchReport(
  candidate: ScoredCharacterCandidate,
  role: 'primary' | 'secondary' | 'contrasting',
): CharacterMatchReport {
  const { character, alignmentIndex, similarityLabel, dimensionDiffs } = candidate

  // Closest matching dimensions (prioritizing closest alignment + higher evidence weight)
  const closest = [...dimensionDiffs].sort((a, b) => {
    const scoreA = a.diff - a.weight * 3
    const scoreB = b.diff - b.weight * 3
    if (scoreA !== scoreB) return scoreA - scoreB
    return a.dimensionId.localeCompare(b.dimensionId)
  })

  // Widest differing dimensions
  const widest = [...dimensionDiffs].sort((a, b) => {
    if (b.diff !== a.diff) return b.diff - a.diff
    return b.weight - a.weight
  })

  const connectionSource = closest.filter((d) => d.diff <= 24)
  const topConnections = (connectionSource.length >= 2 ? connectionSource : closest).slice(0, 4)

  const dimensionConnections: DimensionConnectionDetail[] = topConnections.map((d) => {
    const def = DIMENSIONS_MAP[d.dimensionId]
    const userLabel = formatTendencyLabel(d.dimensionId, d.userScore)
    const charLabel = formatTendencyLabel(d.dimensionId, d.characterScore)
    const resemblanceExplanation =
      d.diff <= 10
        ? `Both your responses (${d.userScore}/100) and ${character.name}'s portrayal lean very similarly in ${def.name.toLowerCase()}: ${d.rationale}`
        : `Within ${d.diff} points on ${def.name.toLowerCase()} (yours: ${d.userScore}/100), both lean in a comparable direction here: ${d.rationale}`

    return {
      dimensionId: d.dimensionId,
      dimensionName: def.name,
      userScore: d.userScore,
      characterScore: d.characterScore,
      difference: d.diff,
      userTendencyLabel: userLabel,
      characterTendencyLabel: charLabel,
      resemblanceExplanation,
    }
  })

  const diffCandidates = widest.filter((d) => d.diff >= 16)
  const selectedDiffs = (diffCandidates.length > 0 ? diffCandidates : widest.slice(0, 2)).slice(0, 3)

  const whereYouDiffer = selectedDiffs.map((d) => {
    const def = DIMENSIONS_MAP[d.dimensionId]
    const userLabel = formatTendencyLabel(d.dimensionId, d.userScore)
    const charLabel = formatTendencyLabel(d.dimensionId, d.characterScore)
    const directionPhrase =
      d.userScore > d.characterScore
        ? `your pattern scores noticeably higher (${d.userScore}/100, leaning ${userLabel.toLowerCase()}) while ${character.name}'s narrative portrayal leans closer to ${charLabel.toLowerCase()}`
        : `your profile leans more toward ${userLabel.toLowerCase()} (${d.userScore}/100) whereas ${character.name}'s story centers more strongly on ${charLabel.toLowerCase()}`

    return {
      dimensionId: d.dimensionId,
      dimensionName: def.name,
      userScore: d.userScore,
      characterScore: d.characterScore,
      difference: d.diff,
      differenceExplanation: `In ${def.name.toLowerCase()} (${d.diff}-pt contrast), ${directionPhrase}. ${d.rationale}`,
    }
  })

  const leadConnNames = dimensionConnections
    .slice(0, 2)
    .map((c) => `${c.dimensionName.toLowerCase()} (${c.userScore}/100)`)
    .join(' and ')

  const mythTraditionPrefix =
    character.category === 'mythology'
      ? 'Approached strictly as a literary and philosophical parallel: '
      : ''

  const whyThisCharacter =
    role === 'contrasting'
      ? `${mythTraditionPrefix}${character.name} offers an illuminating foil (${similarityLabel}). While your core habits diverge clearly in ${whereYouDiffer[0]?.dimensionName.toLowerCase() ?? 'key priorities'}, inspecting that contrast highlights subtle trade-offs in ${character.matchingExplanation.charAt(0).toLowerCase()}${character.matchingExplanation.slice(1)}`
      : `${mythTraditionPrefix}${character.name} (${similarityLabel}) aligns most visibly through ${leadConnNames}. ${character.matchingExplanation}`

  const sharedTraits = [
    ...dimensionConnections.slice(0, 2).map((c) => `${c.dimensionName}: ${c.resemblanceExplanation}`),
    ...character.coreValues.slice(0, 2).map((v) => `Shared value anchor: ${v}`),
  ]

  const unexpectedBridge = closest[0]
  const interestingConnection =
    role === 'contrasting' && unexpectedBridge
      ? `Despite standing far apart in ${whereYouDiffer[0]?.dimensionName ?? 'core style'}, an unexpected point of overlap appears in ${DIMENSIONS_MAP[unexpectedBridge.dimensionId].name.toLowerCase()} (${unexpectedBridge.diff}-pt difference). ${character.interestingConnectionCue}`
      : character.interestingConnectionCue

  return {
    character,
    role,
    alignmentIndex,
    similarityLabel,
    whyThisCharacter,
    sharedTraits,
    dimensionConnections,
    whereYouDiffer,
    interestingConnection,
    reflectionQuestion: character.reflectionQuestion,
  }
}

export function computeCategoryMatches(
  userScores: Record<DimensionId, number>,
  category: CharacterCategory,
  characters: CharacterProfile[],
): CategoryMatchBundle {
  const pool = characters.filter((c) => c.category === category)
  const scored: ScoredCharacterCandidate[] = []

  for (const char of pool) {
    const candidate = scoreCharacterCandidate(userScores, char)
    if (candidate) scored.push(candidate)
  }

  if (scored.length === 0) {
    return {
      category,
      primary: null,
      secondary: null,
      contrasting: null,
      noMatchReason:
        pool.length === 0
          ? 'No character profiles are currently loaded in this category.'
          : 'Insufficient mapped dimension data in this category to compute a responsible comparison.',
    }
  }

  const ranked = [...scored].sort((a, b) => {
    if (b.alignmentIndex !== a.alignmentIndex) return b.alignmentIndex - a.alignmentIndex
    if (a.weightedMad !== b.weightedMad) return a.weightedMad - b.weightedMad
    return a.character.id.localeCompare(b.character.id)
  })

  const best = ranked[0]
  if (best.alignmentIndex < 45) {
    return {
      category,
      primary: null,
      secondary: null,
      contrasting: null,
      noMatchReason:
        'None of the profiles in this category crossed minimum pattern alignment; browse the library directly instead of relying on a forced match.',
    }
  }

  const primary = buildCharacterMatchReport(best, 'primary')

  // Secondary must provide a meaningfully differentiated pattern (different dominant #1 OR centroid distance >= 12 pts)
  const remaining = ranked.filter((c) => c.character.id !== best.character.id && c.alignmentIndex >= 45)
  const distinctSecondary = remaining.find(
    (c) =>
      c.character.dominantDimensions[0] !== best.character.dominantDimensions[0] ||
      measureInterCharacterDistance(c.character, best.character) >= 12,
  )
  const secondaryCandidate = distinctSecondary ?? remaining[0] ?? null
  const secondary = secondaryCandidate ? buildCharacterMatchReport(secondaryCandidate, 'secondary') : null

  // Contrasting must diverge materially on >=2 dimensions OR weightedMad >= 26 AND keep alignment <= 62 (never force an unrelated high match!)
  const usedIds = new Set<string>([best.character.id])
  if (secondaryCandidate) usedIds.add(secondaryCandidate.character.id)

  const contrastPool = scored
    .filter((c) => !usedIds.has(c.character.id))
    .map((c) => {
      const wideCount = c.dimensionDiffs.filter((d) => d.diff >= 26).length
      const hasBridge = c.dimensionDiffs.some((d) => d.diff <= 18)
      const isValidContrast =
        (wideCount >= 2 || c.weightedMad >= 26) && c.alignmentIndex <= 62
      return {
        candidate: c,
        wideCount,
        hasBridge,
        isValidContrast,
        contrastRank: c.weightedMad + (hasBridge ? 6 : 0),
      }
    })
    .filter((item) => item.isValidContrast)
    .sort((a, b) => {
      if (b.contrastRank !== a.contrastRank) return b.contrastRank - a.contrastRank
      return a.candidate.character.id.localeCompare(b.candidate.character.id)
    })

  const contrasting =
    contrastPool.length > 0
      ? buildCharacterMatchReport(contrastPool[0].candidate, 'contrasting')
      : null

  return {
    category,
    primary,
    secondary,
    contrasting,
  }
}

/**
 * Computes optional scenario refinement offsets without ever mutating the original
 * assessment scores. Clamped cleanly to 0..100 on a fresh copy.
 */
export function applyCharacterMirrorRefinement(
  baseScores: Record<DimensionId, number>,
  scenarioAnswers: Record<string, string>,
  scenarios: CharacterMirrorScenario[] = CHARACTER_MIRROR_SCENARIOS,
): { scores: Record<DimensionId, number>; answeredCount: number; isRefined: boolean } {
  const next = { ...baseScores }
  let answeredCount = 0

  for (const scenario of scenarios) {
    const chosenId = scenarioAnswers[scenario.id]
    if (!chosenId) continue
    const choice = scenario.choices.find((c) => c.id === chosenId)
    if (!choice) continue
    answeredCount += 1

    for (const [dimId, delta] of Object.entries(choice.dimensionOffsets) as Array<
      [DimensionId, number]
    >) {
      if (typeof delta === 'number' && Number.isFinite(delta)) {
        next[dimId] = clampScore(next[dimId] + delta)
      }
    }
  }

  return {
    scores: next,
    answeredCount,
    isRefined: answeredCount > 0,
  }
}

export function generateCharacterMirrorMatches(
  scoringOrScores: AssessmentScoringResult | Record<DimensionId, number>,
  scenarioAnswers: Record<string, string> = {},
  characters: CharacterProfile[] = ALL_CHARACTERS,
  scenarios: CharacterMirrorScenario[] = CHARACTER_MIRROR_SCENARIOS,
): CharacterMirrorResult {
  const baseScores =
    'dimensions' in scoringOrScores
      ? extractScoreMap(scoringOrScores)
      : (() => {
          const clean = {} as Record<DimensionId, number>
          for (const dimId of DIMENSION_IDS) {
            clean[dimId] = clampScore(scoringOrScores[dimId] ?? 50)
          }
          return clean
        })()

  const { scores, answeredCount, isRefined } = applyCharacterMirrorRefinement(
    baseScores,
    scenarioAnswers,
    scenarios,
  )

  const matchesByCategory = {} as Record<CharacterCategory, CategoryMatchBundle>
  for (const category of CHARACTER_CATEGORIES) {
    matchesByCategory[category] = computeCategoryMatches(scores, category, characters)
  }

  return {
    matchesByCategory,
    usedScores: scores,
    isRefined,
    answeredScenarioCount: answeredCount,
  }
}

export function runCharacterMirrorAudit(
  characters: CharacterProfile[] = ALL_CHARACTERS,
): CharacterMirrorAuditSummary {
  const countsByCategory: Record<CharacterCategory, number> = {
    movies: 0,
    superheroes: 0,
    mythology: 0,
  }
  const completenessIssues: CharacterMirrorAuditSummary['completenessIssues'] = []
  const dimensionCoverageByCategory = {} as Record<CharacterCategory, Record<DimensionId, number>>

  for (const cat of CHARACTER_CATEGORIES) {
    const rec = {} as Record<DimensionId, number>
    for (const d of DIMENSION_IDS) rec[d] = 0
    dimensionCoverageByCategory[cat] = rec
  }

  const seenIds = new Set<string>()
  for (const char of characters) {
    countsByCategory[char.category] += 1
    if (seenIds.has(char.id)) {
      completenessIssues.push({
        characterId: char.id,
        characterName: char.name,
        issue: 'Duplicate character ID detected.',
      })
    }
    seenIds.add(char.id)

    const mappedCount = DIMENSION_IDS.filter((id) => {
      const entry = char.dimensionProfile[id]
      if (entry && entry.weight > 0) {
        dimensionCoverageByCategory[char.category][id] += 1
        return true
      }
      return false
    }).length

    if (mappedCount < 5) {
      completenessIssues.push({
        characterId: char.id,
        characterName: char.name,
        issue: `Only ${mappedCount} dimensions mapped (recommend >= 5).`,
      })
    }
    if (char.coreValues.length < 2 || char.evidenceRules.length < 1 || !char.sourceNotes.trim()) {
      completenessIssues.push({
        characterId: char.id,
        characterName: char.name,
        issue: 'Missing core values, evidence rules, or source attribution notes.',
      })
    }
  }

  // Flag any character pair within the same category closer than 12 weighted pts
  const nearDuplicatePairs: CharacterMirrorAuditSummary['nearDuplicatePairs'] = []
  for (const cat of CHARACTER_CATEGORIES) {
    const pool = characters.filter((c) => c.category === cat)
    for (let i = 0; i < pool.length; i += 1) {
      for (let j = i + 1; j < pool.length; j += 1) {
        const dist = measureInterCharacterDistance(pool[i], pool[j])
        if (dist < 12) {
          nearDuplicatePairs.push({
            category: cat,
            charA: pool[i].name,
            charB: pool[j].name,
            weightedDistance: dist,
          })
        }
      }
    }
  }

  const synthetic = runAllSyntheticProfiles()
  const syntheticExamples = synthetic.map((p) => {
    const run1 = generateCharacterMirrorMatches(p.scoring, {}, characters)
    const run2 = generateCharacterMirrorMatches(p.scoring, {}, characters)
    const determinismVerified =
      run1.matchesByCategory.movies.primary?.character.id ===
        run2.matchesByCategory.movies.primary?.character.id &&
      run1.matchesByCategory.superheroes.primary?.character.id ===
        run2.matchesByCategory.superheroes.primary?.character.id &&
      run1.matchesByCategory.mythology.primary?.character.id ===
        run2.matchesByCategory.mythology.primary?.character.id

    return {
      profileCode: p.spec.code,
      profileName: p.spec.name,
      archetypeTitle: p.report.archetypeTitle,
      moviesPrimary: run1.matchesByCategory.movies.primary?.character.name ?? 'None',
      moviesSecondary: run1.matchesByCategory.movies.secondary?.character.name ?? 'None',
      moviesContrasting: run1.matchesByCategory.movies.contrasting?.character.name ?? null,
      superheroesPrimary: run1.matchesByCategory.superheroes.primary?.character.name ?? 'None',
      superheroesSecondary: run1.matchesByCategory.superheroes.secondary?.character.name ?? 'None',
      superheroesContrasting: run1.matchesByCategory.superheroes.contrasting?.character.name ?? null,
      mythologyPrimary: run1.matchesByCategory.mythology.primary?.character.name ?? 'None',
      mythologySecondary: run1.matchesByCategory.mythology.secondary?.character.name ?? 'None',
      mythologyContrasting: run1.matchesByCategory.mythology.contrasting?.character.name ?? null,
      determinismVerified,
    }
  })

  return {
    totalCharacters: characters.length,
    countsByCategory,
    completenessIssues,
    nearDuplicatePairs,
    dimensionCoverageByCategory,
    syntheticExamples,
  }
}
