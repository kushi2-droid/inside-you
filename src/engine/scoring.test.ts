import { describe, expect, it } from 'vitest'
import { DIMENSIONS } from '../data/dimensions.ts'
import { DECISION_DILEMMAS } from '../data/decisionDilemmas.ts'
import { OTHER_PERSPECTIVE_QUESTIONS } from '../data/otherPerspectiveQuestions.ts'
import { ASSESSMENT_QUESTIONS, CONSISTENCY_PAIRS } from '../data/questions.ts'
import { generatePersonalizedReport } from './interpretation.ts'
import { analyzeProfileStructure, ARCHETYPE_TIE_TOLERANCE, rankDimensionsTieAware } from './archetypeSelection.ts'
import {
  calculateAssessmentScores,
  calculateOtherPerspectiveSummary,
  getChoiceNormalizedValueForDimension,
} from './scoring.ts'
import { runFullDiagnosticReport } from './auditRunner.ts'
import {
  runArchetypeStabilityAudit,
  runBalancedProfileAudit,
  runLargeArchetypeReachabilityAudit,
  runLowerPoleAudit,
  runTieAlgorithmComparison,
} from './stabilityLab.ts'
import { SYNTHETIC_PROFILE_SPECS, runSyntheticProfile } from './syntheticLab.ts'
import { DIMENSION_IDS, type DimensionId } from '../types/assessment.ts'
import {
  buildScoringResultFromAggregateScores,
  decodeShareToken,
  encodeShareToken,
} from '../utils/share.ts'
import { formatReportAsMarkdown } from '../utils/exportReport.ts'
import {
  buildContextLenses,
  compareProfiles,
  extractShareTokenFromInput,
  resolveSharedProfileFromInput,
} from './comparison.ts'
import { detectPersonalityParadoxes } from './deepInsights.ts'

function buildAnswersForDimensionProfile(
  targetScores: Partial<Record<DimensionId, 'high' | 'low'>>,
): Record<string, string> {
  const answers: Record<string, string> = {}

  for (const question of ASSESSMENT_QUESTIONS) {
    const dimPref = targetScores[question.primaryDimension] ?? 'high'

    if (question.format === 'situational') {
      let bestChoice = question.choices[0]
      let bestScore = dimPref === 'high' ? -1 : 999

      for (const choice of question.choices) {
        const val = choice.dimensionScores?.[question.primaryDimension] ?? 2
        if (dimPref === 'high' && val > bestScore) {
          bestScore = val
          bestChoice = choice
        } else if (dimPref === 'low' && val < bestScore) {
          bestScore = val
          bestChoice = choice
        }
      }
      answers[question.id] = bestChoice.id
    } else {
      const isReversed =
        question.reverseDimensions?.includes(question.primaryDimension) ||
        Boolean(question.reverseScored)

      const wantMax = dimPref === 'high'
      const targetScale = wantMax ? (isReversed ? 0 : 4) : isReversed ? 4 : 0
      const match =
        question.choices.find((c) => c.scaleValue === targetScale) ?? question.choices[2]
      answers[question.id] = match.id
    }
  }

  return answers
}

describe('Question Bank Integrity', () => {
  it('contains exactly 50 unique questions balanced across formats and 8 dimensions', () => {
    expect(ASSESSMENT_QUESTIONS).toHaveLength(50)
    expect(DIMENSIONS).toHaveLength(8)

    const ids = new Set(ASSESSMENT_QUESTIONS.map((q) => q.id))
    expect(ids.size).toBe(50)

    const orders = ASSESSMENT_QUESTIONS.map((q) => q.order)
    expect(orders).toEqual(Array.from({ length: 50 }, (_, idx) => idx + 1))

    const agreementCount = ASSESSMENT_QUESTIONS.filter((q) => q.format === 'agreement').length
    const situationalCount = ASSESSMENT_QUESTIONS.filter((q) => q.format === 'situational').length
    const reflectionCount = ASSESSMENT_QUESTIONS.filter((q) => q.format === 'reflection').length

    expect(agreementCount).toBe(20)
    expect(situationalCount).toBe(20)
    expect(reflectionCount).toBe(10)

    for (const dimId of DIMENSION_IDS) {
      const contributing = ASSESSMENT_QUESTIONS.filter(
        (q) => q.dimensions.includes(dimId) && (q.scoringWeights[dimId] ?? 0) > 0,
      )
      expect(contributing.length).toBeGreaterThanOrEqual(8)
    }
  })

  it('has valid situational dimension scores and consistency pairs', () => {
    for (const q of ASSESSMENT_QUESTIONS) {
      if (q.format === 'situational') {
        expect(q.choices).toHaveLength(4)
        for (const dimId of q.dimensions) {
          const maxForDim = Math.max(
            ...q.choices.map((c) => c.dimensionScores?.[dimId] ?? -1),
          )
          expect(maxForDim).toBeGreaterThanOrEqual(3)
          for (const choice of q.choices) {
            expect(choice.dimensionScores?.[dimId]).toBeDefined()
          }
        }
      } else {
        expect(q.choices).toHaveLength(5)
      }
    }

    const questionIds = new Set(ASSESSMENT_QUESTIONS.map((q) => q.id))
    for (const pair of CONSISTENCY_PAIRS) {
      expect(questionIds.has(pair.questionA)).toBe(true)
      expect(questionIds.has(pair.questionB)).toBe(true)
      expect(pair.questionA).not.toBe(pair.questionB)
    }
  })
})

describe('Scoring Engine & Acceptance Guarantees', () => {
  it('handles empty and incomplete answers without NaN or misleading report approval (TEST 9)', () => {
    const emptyResult = calculateAssessmentScores({})
    expect(emptyResult.status).toBe('insufficient')
    expect(emptyResult.canGenerateReport).toBe(false)
    expect(emptyResult.completeness.answeredCount).toBe(0)
    expect(emptyResult.completeness.percentage).toBe(0)

    for (const dim of emptyResult.orderedDimensions) {
      expect(Number.isFinite(dim.score)).toBe(true)
      expect(dim.score).toBe(0)
    }

    const partialAnswers: Record<string, string> = {}
    for (const q of ASSESSMENT_QUESTIONS.slice(0, 25)) {
      partialAnswers[q.id] = q.choices[0].id
    }
    const partialResult = calculateAssessmentScores(partialAnswers)
    expect(partialResult.canGenerateReport).toBe(false)
    expect(partialResult.completeness.answeredCount).toBe(25)
    expect(partialResult.completeness.percentage).toBe(50)
    expect(partialResult.completeness.missingQuestionOrders).toHaveLength(25)
  })

  it('applies reverse scoring accurately on agreement and reflection items (TEST 7)', () => {
    // Straight-picking choice '5' (Strongly agree / Almost always) on everything should NOT yield 100 everywhere
    const alwaysLastChoice: Record<string, string> = {}
    for (const q of ASSESSMENT_QUESTIONS) {
      alwaysLastChoice[q.id] = q.choices[q.choices.length - 1].id
    }
    const result = calculateAssessmentScores(alwaysLastChoice)
    expect(result.canGenerateReport).toBe(true)
    for (const dim of result.orderedDimensions) {
      expect(dim.score).toBeLessThan(85)
    }
  })

  it('gives valid bounded scores across all 8 dimensions (TEST 8)', () => {
    const neutralAnswers: Record<string, string> = {}
    for (const q of ASSESSMENT_QUESTIONS) {
      neutralAnswers[q.id] = q.format === 'situational' ? q.choices[1].id : q.choices[2].id
    }
    const result = calculateAssessmentScores(neutralAnswers)
    expect(result.canGenerateReport).toBe(true)
    expect(result.orderedDimensions).toHaveLength(8)
    for (const dim of result.orderedDimensions) {
      expect(dim.score).toBeGreaterThanOrEqual(0)
      expect(dim.score).toBeLessThanOrEqual(100)
    }
    expect(result.measurementConfidence.level).toBe('tentative')
  })

  it('produces identical scores and interpretations for identical responses (TEST 10)', () => {
    const answers = buildAnswersForDimensionProfile({
      cognitive_style: 'high',
      social_orientation: 'low',
      decision_making: 'high',
      emotional_patterns: 'high',
    })

    const scoreA = calculateAssessmentScores(answers)
    const scoreB = calculateAssessmentScores(answers)
    expect(scoreA.dimensions).toEqual(scoreB.dimensions)
    expect(scoreA.consistency.score).toBe(scoreB.consistency.score)

    const reportA = generatePersonalizedReport(scoreA)
    const reportB = generatePersonalizedReport(scoreB)
    expect(reportA).toEqual(reportB)
  })

  it('produces meaningfully different archetypes and narratives for distinct patterns (TEST 11)', () => {
    const analyticalSolitary = buildAnswersForDimensionProfile({
      cognitive_style: 'high',
      decision_making: 'high',
      social_orientation: 'low',
      emotional_patterns: 'high',
      motivation: 'high',
      interpersonal_tendencies: 'low',
      adaptability: 'low',
      self_perception: 'high',
    })

    const warmConnector = buildAnswersForDimensionProfile({
      cognitive_style: 'low',
      decision_making: 'low',
      social_orientation: 'high',
      emotional_patterns: 'high',
      motivation: 'low',
      interpersonal_tendencies: 'high',
      adaptability: 'high',
      self_perception: 'low',
    })

    const score1 = calculateAssessmentScores(analyticalSolitary)
    const score2 = calculateAssessmentScores(warmConnector)

    expect(score1.dimensions.cognitive_style.score).toBeGreaterThan(75)
    expect(score1.dimensions.social_orientation.score).toBeLessThan(35)
    expect(score2.dimensions.social_orientation.score).toBeGreaterThan(75)
    expect(score2.dimensions.interpersonal_tendencies.score).toBeGreaterThan(75)

    const report1 = generatePersonalizedReport(score1)
    const report2 = generatePersonalizedReport(score2)

    expect(report1.archetypeTitle).not.toBe(report2.archetypeTitle)
    expect(report1.overallSummary).not.toBe(report2.overallSummary)
    expect(report1.strengths).not.toEqual(report2.strengths)
    expect(report1.blindSpots).not.toEqual(report2.blindSpots)
  })

  it('encodes and decodes privacy-preserving opt-in share tokens without raw answers', () => {
    const answers = buildAnswersForDimensionProfile({ cognitive_style: 'high' })
    const scoring = calculateAssessmentScores(answers)
    const token = encodeShareToken(scoring)
    const decoded = decodeShareToken(token)

    expect(decoded).not.toBeNull()
    if (decoded) {
      for (const dimId of DIMENSION_IDS) {
        expect(decoded[dimId]).toBe(scoring.dimensions[dimId].score)
      }
      const reconstructed = buildScoringResultFromAggregateScores(decoded)
      expect(reconstructed.canGenerateReport).toBe(true)
      expect(reconstructed.orderedDimensions).toHaveLength(8)
    }

    expect(decodeShareToken('corrupted-token')).toBeNull()
  })

  it('generates grounded lower-pole archetypes when all dimensions lean low and balanced archetypes when flat', () => {
    const allLow = buildAnswersForDimensionProfile({
      cognitive_style: 'low',
      social_orientation: 'low',
      emotional_patterns: 'low',
      decision_making: 'low',
      motivation: 'low',
      interpersonal_tendencies: 'low',
      adaptability: 'low',
      self_perception: 'low',
    })
    const lowScore = calculateAssessmentScores(allLow)
    const lowReport = generatePersonalizedReport(lowScore)
    expect(lowScore.orderedDimensions[0].score).toBeLessThan(50)
    expect(lowReport.archetypeTitle).toBeTruthy()
    expect(lowReport.disclaimer).toContain('not a clinically validated')

    const neutralAll: Record<string, string> = {}
    for (const q of ASSESSMENT_QUESTIONS) {
      neutralAll[q.id] = q.format === 'situational' ? q.choices[1].id : q.choices[2].id
    }
    const balancedScore = calculateAssessmentScores(neutralAll)
    const balancedReport = generatePersonalizedReport(balancedScore)
    expect(balancedReport.archetypeTitle).toBeTruthy()
    expect(balancedReport.dimensionNarratives.cognitive_style.supportingPatterns.length).toBeGreaterThan(0)
  })

  it('detects context tensions across paired items without labeling them as dishonesty and formats markdown export', () => {
    const answers = buildAnswersForDimensionProfile({
      cognitive_style: 'high',
      social_orientation: 'high',
      decision_making: 'high',
    })
    // Deliberately flip q21 (reverse-scored cognitive_style) vs q01 to create a real cross-context tension
    answers.q01 = '5' // Strongly agree (high exploratory)
    answers.q21 = '5' // Strongly agree to sticking with proven methods (low exploratory)

    const scoring = calculateAssessmentScores(answers)
    expect(scoring.consistency.notableTensions.some((t) => t.pairId === 'cp_cognitive_1')).toBe(true)

    const report = generatePersonalizedReport(scoring, answers)
    expect(report.contradictions.some((c) => c.title.includes('Questioning vs. sticking'))).toBe(true)

    const markdown = formatReportAsMarkdown(scoring, report)
    expect(markdown).toContain('# INSIDE YOU — PERSONALITY REFLECTION REPORT')
    expect(markdown).toContain(report.archetypeTitle)
    expect(markdown).toContain('### The Uncomfortable Truth')
    expect(markdown).toContain('Disclaimer:')
  })

  it('safely ignores invalid choice IDs and guards against division by zero', () => {
    const badAnswers: Record<string, string> = {
      q01: 'invalid-choice-id',
      q02: '999',
    }
    const result = calculateAssessmentScores(badAnswers)
    expect(result.completeness.answeredCount).toBe(0)
    expect(result.canGenerateReport).toBe(false)
    for (const dim of result.orderedDimensions) {
      expect(dim.score).toBe(0)
      expect(Number.isNaN(dim.score)).toBe(false)
    }
  })

  it('compares profiles accurately across shared URLs and local snapshots and builds context lenses', () => {
    const answersA = buildAnswersForDimensionProfile({
      cognitive_style: 'high',
      decision_making: 'high',
      social_orientation: 'low',
      adaptability: 'low',
    })
    const profileA = calculateAssessmentScores(answersA)
    const profileB = calculateAssessmentScores(
      buildAnswersForDimensionProfile({
        cognitive_style: 'high',
        decision_making: 'low',
        social_orientation: 'high',
        adaptability: 'high',
      }),
    )

    const token = encodeShareToken(profileB)
    const fakeShareUrl = `https://example.github.io/inside-you/#/results?share=${token}`
    expect(extractShareTokenFromInput(fakeShareUrl)).toBe(token)

    const resolved = resolveSharedProfileFromInput(fakeShareUrl)
    expect(resolved).not.toBeNull()
    if (resolved) {
      const comparison = compareProfiles(profileA, resolved.scoring, 'Friend', 'shared')
      expect(comparison.deltas).toHaveLength(8)
      expect(comparison.alignmentPercent).toBeGreaterThanOrEqual(0)
      expect(comparison.alignmentPercent).toBeLessThanOrEqual(100)
      expect(comparison.insights.length).toBeGreaterThanOrEqual(2)
    }

    const lenses = buildContextLenses(profileA)
    expect(lenses).toHaveLength(3)
    expect(lenses.map((l) => l.id)).toEqual(['grounded', 'pressure', 'friction'])

    const reportA = generatePersonalizedReport(profileA, answersA)
    const firstPrompt = reportA.reflectionRoomPrompts[0]
    const mdWithNotes = formatReportAsMarkdown(profileA, reportA, {
      [firstPrompt.id]: 'Noticed this strongly during Tuesday planning.',
    })
    expect(mdWithNotes).toContain('Noticed this strongly during Tuesday planning.')
  })

  it('generates paradoxes, self-vs-behaviour analysis, hidden patterns, reflection room, identity card, and other perspective triangulation', () => {
    const answers = buildAnswersForDimensionProfile({
      cognitive_style: 'high',
      decision_making: 'high',
      social_orientation: 'low',
      emotional_patterns: 'high',
      motivation: 'high',
      interpersonal_tendencies: 'low',
      adaptability: 'low',
      self_perception: 'high',
    })
    // Trigger explicit Planning vs Spontaneity + Social vs Solitude paradoxes
    answers.q04 = '5' // deliberate planning
    answers.q23 = '5' // rapid gut action (reverse-scored decision_making)
    answers.q02 = '5' // lively group energy
    answers.q19 = '5' // solitary recharge (reverse-scored social_orientation)

    const scoring = calculateAssessmentScores(answers)
    const paradoxes = detectPersonalityParadoxes(answers, scoring)
    expect(paradoxes.some((p) => p.axesLabel.includes('Planning vs. Spontaneity'))).toBe(true)
    expect(paradoxes.some((p) => p.axesLabel.includes('Social Engagement vs. Solitude'))).toBe(true)

    const report = generatePersonalizedReport(scoring, answers)
    expect(report.selfVsBehaviour).toHaveLength(8)
    expect(report.hiddenPatterns.length).toBeGreaterThanOrEqual(1)
    expect(report.uncomfortableTruths.length).toBeGreaterThanOrEqual(1)
    expect(report.reflectionRoomPrompts).toHaveLength(5)
    expect(report.identityCard.topThreeDimensions).toHaveLength(3)
    expect(report.identityCard.profileTitle).toBe(report.archetypeTitle)

    // Verify shared summary mode suppresses raw selfVsBehaviour subset fabrication cleanly
    const sharedReport = generatePersonalizedReport(scoring, {})
    expect(sharedReport.selfVsBehaviour).toEqual([])
    expect(sharedReport.reflectionRoomPrompts).toHaveLength(5)

    // Verify Other Perspective 20-question bank, configurable limits (10 vs 20), and 20 Decision Dilemmas
    expect(OTHER_PERSPECTIVE_QUESTIONS).toHaveLength(20)
    expect(DECISION_DILEMMAS).toHaveLength(20)

    const otherAnswers10: Record<string, string> = {}
    for (const q of OTHER_PERSPECTIVE_QUESTIONS.slice(0, 10)) {
      otherAnswers10[q.id] = q.choices[0].id
    }
    const summary10 = calculateOtherPerspectiveSummary(
      otherAnswers10,
      answers,
      scoring,
      OTHER_PERSPECTIVE_QUESTIONS.slice(0, 10),
    )
    expect(summary10.isComplete).toBe(true)
    expect(summary10.totalQuestions).toBe(10)
    expect(summary10.triangulationRows).toHaveLength(8)

    // Extending limit to 20 with only 10 answered marks session incomplete until remaining 10 are answered
    const summary20Incomplete = calculateOtherPerspectiveSummary(
      otherAnswers10,
      answers,
      scoring,
      OTHER_PERSPECTIVE_QUESTIONS.slice(0, 20),
    )
    expect(summary20Incomplete.isComplete).toBe(false)
    expect(summary20Incomplete.answeredCount).toBe(10)
    expect(summary20Incomplete.totalQuestions).toBe(20)
  })

  it('tracks coveredDimensions cleanly during partial Other Perspective completion without copying main scores', () => {
    const answers = buildAnswersForDimensionProfile({
      cognitive_style: 'high',
      social_orientation: 'high',
      emotional_patterns: 'low',
      decision_making: 'high',
      motivation: 'high',
      interpersonal_tendencies: 'low',
      adaptability: 'high',
      self_perception: 'high',
    })
    const scoring = calculateAssessmentScores(answers)
    const firstQ = OTHER_PERSPECTIVE_QUESTIONS[0]
    const partialSummary = calculateOtherPerspectiveSummary(
      { [firstQ.id]: firstQ.choices[0].id },
      answers,
      scoring,
      OTHER_PERSPECTIVE_QUESTIONS.slice(0, 10),
    )

    expect(partialSummary.isComplete).toBe(false)
    expect(partialSummary.answeredCount).toBe(1)

    for (const dimId of DIMENSION_IDS) {
      if (firstQ.dimensions.includes(dimId)) {
        expect(partialSummary.coveredDimensions[dimId]).toBe(true)
      } else {
        expect(partialSummary.coveredDimensions[dimId]).toBe(false)
        expect(partialSummary.perceivedScores[dimId]).toBe(0)
      }
    }
  })

  it('runs the 20 synthetic personality profiles cleanly with full evidence integrity and 68 unique archetypes', () => {
    expect(SYNTHETIC_PROFILE_SPECS).toHaveLength(20)

    const diagnostic = runFullDiagnosticReport()
    expect(diagnostic.profiles).toHaveLength(20)
    expect(diagnostic.profiles.every((p) => p.isSynthetic)).toBe(true)
    expect(diagnostic.distinctArchetypesAcross20).toBeGreaterThanOrEqual(16)
    expect(diagnostic.falseSimCount).toBe(0)
    expect(diagnostic.falseDiffCount).toBe(0)
    expect(diagnostic.evidenceIssues).toEqual([])
    expect(diagnostic.avgPairwiseTextOverlap).toBeLessThan(35)

    // Verify every dimension demonstrates strong dynamic range across synthetic profiles
    for (const stat of diagnostic.dimStats) {
      expect(stat.syntheticMax - stat.syntheticMin).toBeGreaterThanOrEqual(40)
    }

    // Verify all 68 archetypes have unique titles and all 67 non-fallback archetypes are reachable
    expect(diagnostic.archetypeRows).toHaveLength(68)
    expect(new Set(diagnostic.archetypeRows.map((r) => r.title)).size).toBe(68)
    const nonFallback = diagnostic.archetypeRows.filter((r) => r.category !== 'fallback')
    expect(nonFallback).toHaveLength(67)
    expect(nonFallback.every((r) => r.reachableBySyntheticOrTargetedTest)).toBe(true)

    // Paradox calibration: Independence vs Recognition no longer over-fires across unrelated profiles
    expect(diagnostic.paradoxCounts.paradox_independence_recognition ?? 0).toBeLessThanOrEqual(5)

    // Profile-specific archetype and pattern checks
    const byCode = new Map(diagnostic.profiles.map((p) => [p.spec.code, p]))
    expect(byCode.get('P05')?.report.archetypeTitle).toBe('The Balanced Observer')

    const p06 = byCode.get('P06')
    expect(p06).toBeDefined()
    if (p06) {
      const lowRow = diagnostic.archetypeRows.find((r) => r.title === p06.report.archetypeTitle)
      expect(lowRow?.category).toBe('lower-pole')
      expect(p06.report.hiddenPatterns.some((hp) => hp.id === 'hp_context_shifting_profile')).toBe(false)
      expect(p06.report.uncomfortableTruths.some((ut) => ut.id === 'ut_self_story_gap')).toBe(false)
    }

    const p02 = byCode.get('P02')
    expect(p02?.report.hiddenPatterns.some((hp) => hp.id === 'hp_context_shifting_profile')).toBe(false)
    expect(p02?.report.uncomfortableTruths.some((ut) => ut.id === 'ut_self_story_gap')).toBe(false)

    // Context-dependent profile P08 drops consistency on cross-format pairs and triggers context-shift patterns
    const p08 = byCode.get('P08')
    expect(p08?.scoring.consistency.score).toBeLessThan(75)
    expect(p08?.report.hiddenPatterns.some((hp) => hp.id === 'hp_context_shifting_profile')).toBe(true)
    expect(p08?.report.uncomfortableTruths.some((ut) => ut.id === 'ut_self_story_gap')).toBe(true)

    // Targeted paradox profiles surface their exact paradoxes
    expect(byCode.get('P09')?.report.paradoxes.some((p) => p.id === 'paradox_independence_recognition')).toBe(true)
    expect(byCode.get('P10')?.report.paradoxes.some((p) => p.id === 'paradox_planning_spontaneity')).toBe(true)
    expect(byCode.get('P11')?.report.paradoxes.some((p) => p.id === 'paradox_curiosity_routine')).toBe(true)
    expect(byCode.get('P12')?.report.paradoxes.some((p) => p.id === 'paradox_social_solitude')).toBe(true)
    expect(byCode.get('P16')?.report.paradoxes.some((p) => p.id === 'paradox_confidence_uncertainty')).toBe(true)
  })

  it('prevents q08="b" false paradox triggers and suppresses uncomfortable truths on tentative neutral profiles', () => {
    // q08="b" reflects strategic confidence-building rather than external recognition craving
    const answers = buildAnswersForDimensionProfile({
      cognitive_style: 'high',
      social_orientation: 'low',
      emotional_patterns: 'high',
      decision_making: 'high',
      motivation: 'high',
      interpersonal_tendencies: 'low',
      adaptability: 'high',
      self_perception: 'high',
    })
    answers.q08 = 'b'
    answers.q22 = 'a'
    const noParadoxScoring = calculateAssessmentScores(answers)
    const noParadoxes = detectPersonalityParadoxes(answers, noParadoxScoring)
    expect(noParadoxes.some((p) => p.id === 'paradox_independence_recognition')).toBe(false)

    // Choosing q08="c" (visible praise preference) DOES trigger the paradox with q08 cited accurately
    answers.q08 = 'c'
    const withParadoxScoring = calculateAssessmentScores(answers)
    const withParadoxes = detectPersonalityParadoxes(answers, withParadoxScoring)
    const indepParadox = withParadoxes.find((p) => p.id === 'paradox_independence_recognition')
    expect(indepParadox).toBeDefined()
    expect(indepParadox?.evidence.map((e) => e.questionId)).toContain('q08')

    // Flat neutral profile produces tentative measurement confidence and suppresses Uncomfortable Truths
    const neutralAnswers: Record<string, string> = {}
    for (const q of ASSESSMENT_QUESTIONS) {
      let bestId = q.choices[0].id
      let bestDist = Number.POSITIVE_INFINITY
      for (const c of q.choices) {
        const contrib = getChoiceNormalizedValueForDimension(q, c, q.primaryDimension)
        if (!contrib || contrib.maxScale <= 0) continue
        const norm = contrib.obtainedScale / contrib.maxScale
        const dist = Math.abs(norm - 0.5)
        if (dist < bestDist) {
          bestDist = dist
          bestId = c.id
        }
      }
      neutralAnswers[q.id] = bestId
    }
    const neutralScoring = calculateAssessmentScores(neutralAnswers)
    expect(neutralScoring.measurementConfidence.level).toBe('tentative')
    const neutralReport = generatePersonalizedReport(neutralScoring, neutralAnswers)
    expect(neutralReport.uncomfortableTruths).toEqual([])

    // Verify deterministic synthetic reproducibility across separate runs
    const firstP16 = runSyntheticProfile(SYNTHETIC_PROFILE_SPECS[15])
    const secondP16 = runSyntheticProfile(SYNTHETIC_PROFILE_SPECS[15])
    expect(firstP16.answers).toEqual(secondP16.answers)
    expect(firstP16.report.archetypeTitle).toBe(secondP16.report.archetypeTitle)
  })
})

describe('Phase 2.5 Archetype Stability, Tie-Awareness & Narrative Continuity', () => {
  function makeScoreProfile(
    overrides: Partial<Record<DimensionId, number>>,
    base = 50,
  ): Record<DimensionId, number> {
    const scores = {} as Record<DimensionId, number>
    for (const id of DIMENSION_IDS) scores[id] = base
    return { ...scores, ...overrides }
  }

  it('1–4. handles exact ties, 1-pt & 2-pt near-ties without reversal, and separates cleanly at 3+ pt gaps', () => {
    expect(ARCHETYPE_TIE_TOLERANCE).toBe(2)

    // 1. Exact tie (82, 82) and 2. One-point swap (81/80 <-> 80/81) preserve archetype & co-dominant narrative
    const sExact = buildScoringResultFromAggregateScores(
      makeScoreProfile({ cognitive_style: 82, decision_making: 82, motivation: 72 }, 46),
    )
    const s81_80 = buildScoringResultFromAggregateScores(
      makeScoreProfile({ cognitive_style: 81, decision_making: 80, motivation: 72 }, 46),
    )
    const s80_81 = buildScoringResultFromAggregateScores(
      makeScoreProfile({ cognitive_style: 80, decision_making: 81, motivation: 72 }, 46),
    )
    const rExact = generatePersonalizedReport(sExact)
    const r81_80 = generatePersonalizedReport(s81_80)
    const r80_81 = generatePersonalizedReport(s80_81)
    expect(r81_80.archetypeTitle).toBe(rExact.archetypeTitle)
    expect(r80_81.archetypeTitle).toBe(r81_80.archetypeTitle)
    expect(r81_80.overallSummary).toContain('near-equal prominence')

    // 3. Two-point difference (82 vs 80 <-> 80 vs 82) remains stable inside T=2
    const s82_80 = buildScoringResultFromAggregateScores(
      makeScoreProfile({ cognitive_style: 82, decision_making: 80, motivation: 72 }, 46),
    )
    const s80_82 = buildScoringResultFromAggregateScores(
      makeScoreProfile({ cognitive_style: 80, decision_making: 82, motivation: 72 }, 46),
    )
    expect(generatePersonalizedReport(s82_80).archetypeTitle).toBe(
      generatePersonalizedReport(s80_82).archetypeTitle,
    )

    // 4. Meaningful 4-pt difference (84 vs 80, diff > 2) separates cleanly between Curious Strategist & Systems Architect
    const sCogLead = buildScoringResultFromAggregateScores(
      makeScoreProfile({ cognitive_style: 84, decision_making: 80, motivation: 72 }, 46),
    )
    const sDecLead = buildScoringResultFromAggregateScores(
      makeScoreProfile({ cognitive_style: 80, decision_making: 84, motivation: 72 }, 46),
    )
    expect(generatePersonalizedReport(sCogLead).archetypeTitle).toBe('The Curious Strategist')
    expect(generatePersonalizedReport(sDecLead).archetypeTitle).toBe('The Systems Architect')
  })

  it('5–9. validates boundary scores (0/100), equal scores, balanced cases, single dominant, and co-dominant pairs', () => {
    // 5. Boundary 0 & 100
    const allZero = buildScoringResultFromAggregateScores(makeScoreProfile({}, 0))
    const allHundred = buildScoringResultFromAggregateScores(makeScoreProfile({}, 100))
    expect(generatePersonalizedReport(allZero).archetypeTitle).toBe('The Quiet Realist')
    expect(generatePersonalizedReport(allHundred).archetypeTitle).toBe('The Versatile Integrator')

    const zeroAnchoredLow = buildScoringResultFromAggregateScores(
      makeScoreProfile({ adaptability: 0 }, 38),
    )
    expect(generatePersonalizedReport(zeroAnchoredLow).archetypeTitle).toBe('The Steady Traditionalist')

    // 6. All scores equal
    expect(
      generatePersonalizedReport(buildScoringResultFromAggregateScores(makeScoreProfile({}, 50)))
        .archetypeTitle,
    ).toBe('The Balanced Observer')
    expect(
      generatePersonalizedReport(buildScoringResultFromAggregateScores(makeScoreProfile({}, 32)))
        .archetypeTitle,
    ).toBe('The Quiet Realist')
    expect(
      generatePersonalizedReport(buildScoringResultFromAggregateScores(makeScoreProfile({}, 72)))
        .archetypeTitle,
    ).toBe('The Versatile Integrator')

    // 7. Balanced audit suite & 8. One clearly dominant dimension
    const balancedAudit = runBalancedProfileAudit()
    const near50 = balancedAudit.find((b) => b.id === 'bal_near_50')!
    const mildPeak = balancedAudit.find((b) => b.id === 'bal_one_mild_peak')!
    const wideMod = balancedAudit.find((b) => b.id === 'bal_wide_moderate')!
    const highFlat = balancedAudit.find((b) => b.id === 'bal_high_flat')!
    expect(near50.archetypeTitle).toBe('The Balanced Observer')
    expect(near50.strengthTitles.length).toBeGreaterThanOrEqual(3)
    expect(near50.identityCardTop1).toContain('Balanced')
    expect(mildPeak.archetypeTitle).toBe('The Balanced Observer')
    expect(wideMod.archetypeTitle).toBe('The Balanced Observer')
    expect(highFlat.archetypeTitle).toBe('The Versatile Integrator')

    const oneStrongDom = buildScoringResultFromAggregateScores(
      makeScoreProfile({ motivation: 88, decision_making: 58 }, 48),
    )
    expect(generatePersonalizedReport(oneStrongDom).archetypeTitle).toBe('The Disciplined Finisher')

    // 9. Three-way tie acknowledges all three co-dominant anchors
    const threeWay = buildScoringResultFromAggregateScores(
      makeScoreProfile({ emotional_patterns: 87, decision_making: 87, self_perception: 87 }, 48),
    )
    const threeReport = generatePersonalizedReport(threeWay)
    expect(threeReport.overallSummary).toContain('co-led in near-equal prominence')
    expect(threeReport.overallSummary).toContain('emotional patterns')
    expect(threeReport.overallSummary).toContain('decision-making')
    expect(threeReport.overallSummary).toContain('self-perception')
  })

  it('10–13. audits all 8 lower-pole archetypes, high-pole profiles, balanced thresholds, and lower-pole cushions', () => {
    // 10. Every lower-pole archetype has >=3 strengths, >=2 blind spots, and accurate low-pole Identity Card
    const lowAudit = runLowerPoleAudit()
    expect(lowAudit).toHaveLength(8)
    for (const item of lowAudit) {
      expect(item.strengthCount).toBeGreaterThanOrEqual(3)
      expect(item.blindSpotTitles.length).toBeGreaterThanOrEqual(2)
      expect(item.identityCardTop1).toContain(item.lowPoleLabel)
    }

    // Soft lower-pole cushion prevents 49 -> 50 single-point flip when profile is predominantly low
    const softLow = buildScoringResultFromAggregateScores(
      makeScoreProfile(
        {
          cognitive_style: 50,
          decision_making: 48,
          emotional_patterns: 44,
          social_orientation: 16,
          adaptability: 24,
          motivation: 28,
          interpersonal_tendencies: 30,
          self_perception: 32,
        },
      ),
    )
    expect(generatePersonalizedReport(softLow).archetypeTitle).toBe('The Selective Solitary')

    // 11. Spiked high-pole P07 retains distinct leadership archetype rather than flattening into Balanced
    const synReport = runFullDiagnosticReport()
    const byCode = new Map(synReport.profiles.map((p) => [p.spec.code, p]))
    expect(byCode.get('P07')?.report.archetypeTitle).toBe('The Momentum Builder')

    // 12–13. Perturbations around P05 (+3 at top2) & P06 (+3 at lowest) stay completely stable
    const stability = runArchetypeStabilityAudit()
    expect(stability.unstableExamples).toEqual([])
    expect(stability.smallPerturbationUnstablePct).toBe(0)
    expect(stability.minimalArchetypeChangePct).toBeLessThan(8)
    expect(stability.meanNarrativeOverlapMinimalPct).toBeGreaterThanOrEqual(95)

    const p05Summary = stability.profileSummaries.find((s) => s.profileCode === 'P05')!
    const p06Summary = stability.profileSummaries.find((s) => s.profileCode === 'P06')!
    expect(p05Summary.unstableCount).toBe(0)
    expect(p06Summary.unstableCount).toBe(0)
  })

  it('14–16. verifies determinism, cross-surface archetype consistency, 1,200-profile reachability, and algorithm comparison', () => {
    // 14. Determinism & exact match across Results report, Identity Card, Markdown export, and Profile Comparison
    const answers = buildAnswersForDimensionProfile({
      cognitive_style: 'high',
      decision_making: 'high',
      motivation: 'high',
      social_orientation: 'low',
    })
    const scoring = calculateAssessmentScores(answers)
    const report = generatePersonalizedReport(scoring, answers)
    const md = formatReportAsMarkdown(scoring, report)
    const comp = compareProfiles(scoring, scoring, 'Self Check', 'snapshot')
    const rank1 = rankDimensionsTieAware(scoring)
    const rank2 = rankDimensionsTieAware(scoring)
    expect(rank1.map((d) => d.dimensionId)).toEqual(rank2.map((d) => d.dimensionId))
    expect(report.identityCard.profileTitle).toBe(report.archetypeTitle)
    expect(md).toContain(`## ${report.archetypeTitle}`)
    expect(comp.comparisonArchetype).toBe(report.archetypeTitle)
    expect(analyzeProfileStructure(scoring).ranked[0].dimensionId).toBe(rank1[0].dimensionId)

    // 15. 1,200-profile mathematical reachability hits all 67 non-fallback archetypes with 0 accidental fallbacks
    const reach = runLargeArchetypeReachabilityAudit(1200)
    expect(reach.isSyntheticScoreSample).toBe(true)
    expect(reach.reachableArchetypeCount).toBe(67)
    expect(reach.fallbackCount).toBe(0)
    expect(reach.balancedCounts['The Versatile Integrator']).toBeGreaterThanOrEqual(1)
    expect(reach.balancedCounts['The Quiet Realist']).toBeGreaterThanOrEqual(1)
    expect(reach.balancedCounts['The Balanced Observer']).toBeGreaterThanOrEqual(1)

    // 16. Algorithm comparison validates adopted affinity T=2 outperforms strict & canonical baselines
    const comparison = runTieAlgorithmComparison(1200)
    const baseline = comparison.find((c) => c.id === 'baseline_strict')!
    const adopted = comparison.find((c) => c.id === 'affinity_t2_adopted')!
    expect(adopted.minimalChangePct).toBeLessThan(baseline.minimalChangePct)
    expect(adopted.smallUnstableCount).toBe(0)
    expect(adopted.reachableArchetypes).toBe(67)
  })
})
