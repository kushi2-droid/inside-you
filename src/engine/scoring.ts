import { DIMENSIONS_MAP } from '../data/dimensions.ts'
import { OTHER_PERSPECTIVE_QUESTIONS } from '../data/otherPerspectiveQuestions.ts'
import { ASSESSMENT_QUESTIONS, CONSISTENCY_PAIRS } from '../data/questions.ts'
import {
  DIMENSION_IDS,
  type AssessmentQuestion,
  type AssessmentScoringResult,
  type CompletenessMetrics,
  type ConsistencyMetrics,
  type ConsistencyPair,
  type ConsistencyTension,
  type DimensionId,
  type DimensionScore,
  type EvidenceRef,
  type MeasurementConfidenceMetrics,
  type OtherPerspectiveQuestion,
  type OtherPerspectiveSummary,
  type OtherPerspectiveTriangulationRow,
  type QuestionChoice,
  type QuestionFormat,
  type ScoreBand,
} from '../types/assessment.ts'

export const MINIMUM_COMPLETION_RATIO = 0.85
export const MINIMUM_DIMENSION_COVERAGE_RATIO = 0.75

export function createDimensionRecord<T>(factory: () => T): Record<DimensionId, T> {
  const record = {} as Record<DimensionId, T>
  for (const dimId of DIMENSION_IDS) {
    record[dimId] = factory()
  }
  return record
}

function clampScore(value: number): number {
  if (!Number.isFinite(value)) return 0
  return Math.max(0, Math.min(100, Math.round(value)))
}

export function getScoreBand(score: number): ScoreBand {
  if (score <= 38) return 'lower'
  if (score >= 62) return 'higher'
  return 'moderate'
}

function isDimensionReversed(question: AssessmentQuestion, dimensionId: DimensionId): boolean {
  if (question.reverseDimensions && question.reverseDimensions.length > 0) {
    return question.reverseDimensions.includes(dimensionId)
  }
  return Boolean(question.reverseScored)
}

export function getChoiceNormalizedValueForDimension(
  question: AssessmentQuestion,
  choice: QuestionChoice,
  dimensionId: DimensionId,
): { obtainedScale: number; maxScale: number } | null {
  if (question.format === 'situational') {
    const score = choice.dimensionScores?.[dimensionId]
    if (typeof score !== 'number' || !Number.isFinite(score)) {
      return null
    }
    const maxScale = question.choices.reduce((max, item) => {
      const candidate = item.dimensionScores?.[dimensionId] ?? 0
      return candidate > max ? candidate : max
    }, 0)
    if (maxScale <= 0) return null
    return { obtainedScale: score, maxScale }
  }

  if (typeof choice.scaleValue !== 'number' || !Number.isFinite(choice.scaleValue)) {
    return null
  }
  const effectiveScale = isDimensionReversed(question, dimensionId)
    ? 4 - choice.scaleValue
    : choice.scaleValue
  return { obtainedScale: effectiveScale, maxScale: 4 }
}

export function resolveChoice(
  question: AssessmentQuestion,
  selectedChoiceId: string | undefined,
): QuestionChoice | undefined {
  if (!selectedChoiceId) return undefined
  return question.choices.find((choice) => choice.id === selectedChoiceId)
}

function computeCompleteness(
  answers: Record<string, string>,
  questions: AssessmentQuestion[],
): CompletenessMetrics {
  const missingQuestionIds: string[] = []
  const missingQuestionOrders: number[] = []

  const perDimensionTotal = createDimensionRecord(() => 0)
  const perDimensionAnswered = createDimensionRecord(() => 0)

  let answeredCount = 0

  for (const question of questions) {
    const choice = resolveChoice(question, answers[question.id])
    const isAnswered = Boolean(choice)

    if (isAnswered) {
      answeredCount += 1
    } else {
      missingQuestionIds.push(question.id)
      missingQuestionOrders.push(question.order)
    }

    for (const dimId of question.dimensions) {
      const weight = question.scoringWeights[dimId] ?? 0
      if (weight > 0) {
        perDimensionTotal[dimId] += 1
        if (isAnswered) {
          perDimensionAnswered[dimId] += 1
        }
      }
    }
  }

  const totalQuestions = questions.length
  const ratio = totalQuestions > 0 ? answeredCount / totalQuestions : 0
  const percentage = clampScore(ratio * 100)

  const perDimensionCoverage = {} as Record<
    DimensionId,
    { answered: number; total: number; ratio: number }
  >

  let allDimensionsMeetMin = true
  for (const dimId of DIMENSION_IDS) {
    const total = perDimensionTotal[dimId]
    const answered = perDimensionAnswered[dimId]
    const dimRatio = total > 0 ? answered / total : 0
    perDimensionCoverage[dimId] = { answered, total, ratio: dimRatio }
    if (dimRatio < MINIMUM_DIMENSION_COVERAGE_RATIO) {
      allDimensionsMeetMin = false
    }
  }

  const isFullyComplete = totalQuestions > 0 && answeredCount === totalQuestions
  const meetsMinimumRequirement =
    totalQuestions > 0 && ratio >= MINIMUM_COMPLETION_RATIO && allDimensionsMeetMin

  return {
    answeredCount,
    totalQuestions,
    percentage,
    missingQuestionIds,
    missingQuestionOrders,
    meetsMinimumRequirement,
    isFullyComplete,
    perDimensionCoverage,
  }
}

function computeConsistency(
  answers: Record<string, string>,
  questionsById: Map<string, AssessmentQuestion>,
  consistencyPairs: ConsistencyPair[],
): ConsistencyMetrics {
  let alignmentSum = 0
  let pairsEvaluated = 0
  const notableTensions: ConsistencyTension[] = []

  for (const pair of consistencyPairs) {
    const qA = questionsById.get(pair.questionA)
    const qB = questionsById.get(pair.questionB)
    if (!qA || !qB) continue

    const cA = resolveChoice(qA, answers[qA.id])
    const cB = resolveChoice(qB, answers[qB.id])
    if (!cA || !cB) continue

    const valA = getChoiceNormalizedValueForDimension(qA, cA, pair.dimension)
    const valB = getChoiceNormalizedValueForDimension(qB, cB, pair.dimension)
    if (!valA || !valB || valA.maxScale <= 0 || valB.maxScale <= 0) continue

    const normA = valA.obtainedScale / valA.maxScale
    const normB = valB.obtainedScale / valB.maxScale
    const spread = Math.abs(normA - normB)
    const alignment = 1 - spread

    alignmentSum += alignment
    pairsEvaluated += 1

    if (spread >= 0.55) {
      notableTensions.push({
        pairId: pair.id,
        dimension: pair.dimension,
        topicLabel: pair.topicLabel,
        description: pair.tensionDescription,
        spread: Math.round(spread * 100) / 100,
        questionOrders: [qA.order, qB.order],
      })
    }
  }

  notableTensions.sort((a, b) => b.spread - a.spread)

  const score = pairsEvaluated > 0 ? clampScore((alignmentSum / pairsEvaluated) * 100) : 0

  if (pairsEvaluated === 0) {
    return {
      score: 0,
      level: 'nuanced',
      label: 'Insufficient paired responses',
      explanation:
        'Too few paired items have been answered to compare how your tendencies show up across different phrasings.',
      pairsEvaluated: 0,
      notableTensions: [],
    }
  }

  if (score >= 74) {
    return {
      score,
      level: 'steady',
      label: 'Steady across contexts',
      explanation:
        'Your responses remained closely aligned across agreement statements, everyday scenarios, and reflection prompts.',
      pairsEvaluated,
      notableTensions,
    }
  }

  if (score >= 52) {
    return {
      score,
      level: 'context-responsive',
      label: 'Context-responsive',
      explanation:
        'Your patterns hold a recognizable center while adapting meaningfully depending on the situation or social stakes.',
      pairsEvaluated,
      notableTensions,
    }
  }

  return {
    score,
    level: 'nuanced',
    label: 'Nuanced & situational',
    explanation:
      'Your answers vary noticeably across related prompts. Rather than indicating error, this often reflects flexible, context-dependent behavior across different areas of life.',
    pairsEvaluated,
    notableTensions,
  }
}

function computeMeasurementConfidence(
  answers: Record<string, string>,
  questions: AssessmentQuestion[],
  completeness: CompletenessMetrics,
  consistency: ConsistencyMetrics,
): MeasurementConfidenceMetrics {
  const scaleValues: number[] = []
  let middleCount = 0

  for (const q of questions) {
    if (q.format === 'situational') continue
    const choice = resolveChoice(q, answers[q.id])
    if (!choice || typeof choice.scaleValue !== 'number') continue
    scaleValues.push(choice.scaleValue)
    if (choice.scaleValue === 2) middleCount += 1
  }

  if (scaleValues.length < 4) {
    return {
      level: 'tentative',
      label: 'Incomplete basis',
      differentiationScore: 0,
      explanation:
        'Too few responses are recorded to distinguish clear personal patterns. Complete all 50 prompts for a meaningful reflection.',
    }
  }

  const mean = scaleValues.reduce((sum, v) => sum + v, 0) / scaleValues.length
  const variance =
    scaleValues.reduce((sum, v) => sum + (v - mean) ** 2, 0) / scaleValues.length
  const stdDev = Math.sqrt(variance)
  const neutralRatio = middleCount / scaleValues.length

  const differentiationScore = clampScore((stdDev / 1.2) * 100)

  if (!completeness.isFullyComplete || differentiationScore < 28 || neutralRatio >= 0.78) {
    return {
      level: 'tentative',
      label: 'Exploratory / tentative basis',
      differentiationScore,
      explanation: !completeness.isFullyComplete
        ? 'Some prompts remain unanswered, so current dimension reflections should be treated as incomplete.'
        : 'Many responses clustered tightly around middle or identical positions, which limits sharp contrast across dimensions. This is a descriptive reflection check, not a statistical metric.',
    }
  }

  if (differentiationScore >= 55 && consistency.score >= 52) {
    return {
      level: 'strong',
      label: 'Clear interpretive basis',
      differentiationScore,
      explanation:
        'Complete responses with clear personal differentiation across prompts allow a grounded descriptive reflection. Note: this reflects answer clarity, not clinical or statistical precision.',
    }
  }

  return {
    level: 'moderate',
    label: 'Moderate interpretive basis',
    differentiationScore,
    explanation:
      'Your responses provide a workable foundation for self-reflection, with nuanced variation across contexts. Interpret insights as reflective prompts rather than fixed measurements.',
  }
}

export function calculateSubsetScoresByFormats(
  answers: Record<string, string>,
  allowedFormats: QuestionFormat[],
  questions: AssessmentQuestion[] = ASSESSMENT_QUESTIONS,
): Record<DimensionId, { score: number; count: number; evidence: EvidenceRef[] }> {
  const obtained = createDimensionRecord(() => 0)
  const minByDim = createDimensionRecord(() => 0)
  const maxByDim = createDimensionRecord(() => 0)
  const counts = createDimensionRecord(() => 0)
  const rawEvidence = createDimensionRecord<Array<{ priority: number; ref: EvidenceRef }>>(() => [])

  for (const question of questions) {
    if (!allowedFormats.includes(question.format)) continue
    const choice = resolveChoice(question, answers[question.id])
    if (!choice) continue

    for (const dimId of question.dimensions) {
      const weight = question.scoringWeights[dimId] ?? 0
      if (weight <= 0 || !Number.isFinite(weight)) continue

      const contribution = getChoiceNormalizedValueForDimension(question, choice, dimId)
      if (!contribution || contribution.maxScale <= 0) continue

      const minScaleForQuestion =
        question.format === 'situational'
          ? question.choices.reduce((min, item) => {
              const cand = item.dimensionScores?.[dimId]
              return typeof cand === 'number' && cand < min ? cand : min
            }, contribution.maxScale)
          : 0

      obtained[dimId] += contribution.obtainedScale * weight
      minByDim[dimId] += minScaleForQuestion * weight
      maxByDim[dimId] += contribution.maxScale * weight
      counts[dimId] += 1

      const extremity = Math.abs(contribution.obtainedScale / contribution.maxScale - 0.5)
      const priority = (question.primaryDimension === dimId ? 2 : 1) * weight + extremity
      rawEvidence[dimId].push({
        priority,
        ref: {
          questionId: question.id,
          order: question.order,
          dimensionId: dimId,
          summaryCue: choice.patternCue,
        },
      })
    }
  }

  const result = {} as Record<
    DimensionId,
    { score: number; count: number; evidence: EvidenceRef[] }
  >

  for (const dimId of DIMENSION_IDS) {
    const span = maxByDim[dimId] - minByDim[dimId]
    const score =
      span > 0
        ? clampScore(((obtained[dimId] - minByDim[dimId]) / span) * 100)
        : maxByDim[dimId] > 0
          ? clampScore((obtained[dimId] / maxByDim[dimId]) * 100)
          : 0
    const sortedRefs = [...rawEvidence[dimId]]
      .sort((a, b) => b.priority - a.priority)
      .slice(0, 3)
      .map((item) => item.ref)
    result[dimId] = {
      score,
      count: counts[dimId],
      evidence: sortedRefs,
    }
  }

  return result
}

export function calculateAssessmentScores(
  answers: Record<string, string>,
  questions: AssessmentQuestion[] = ASSESSMENT_QUESTIONS,
  consistencyPairs: ConsistencyPair[] = CONSISTENCY_PAIRS,
): AssessmentScoringResult {
  const questionsById = new Map(questions.map((q) => [q.id, q]))
  const completeness = computeCompleteness(answers, questions)

  const obtainedByDim = createDimensionRecord(() => 0)
  const maxByDim = createDimensionRecord(() => 0)
  const cuesByDim = createDimensionRecord<Array<{ weight: number; cue: string; ref: EvidenceRef }>>(
    () => [],
  )

  for (const question of questions) {
    const choice = resolveChoice(question, answers[question.id])
    if (!choice) continue

    for (const dimId of question.dimensions) {
      const weight = question.scoringWeights[dimId] ?? 0
      if (weight <= 0 || !Number.isFinite(weight)) continue

      const contribution = getChoiceNormalizedValueForDimension(question, choice, dimId)
      if (!contribution || contribution.maxScale <= 0) continue

      obtainedByDim[dimId] += contribution.obtainedScale * weight
      maxByDim[dimId] += contribution.maxScale * weight

      const isPrimary = question.primaryDimension === dimId
      const extremity = Math.abs(contribution.obtainedScale / contribution.maxScale - 0.5)
      const priority = (isPrimary ? 2 : 1) * weight + extremity
      if (choice.patternCue) {
        cuesByDim[dimId].push({
          weight: priority,
          cue: choice.patternCue,
          ref: {
            questionId: question.id,
            order: question.order,
            dimensionId: dimId,
            summaryCue: choice.patternCue,
          },
        })
      }
    }
  }

  const dimensions = {} as Record<DimensionId, DimensionScore>

  for (const dimId of DIMENSION_IDS) {
    const obtained = obtainedByDim[dimId]
    const maxPossible = maxByDim[dimId]
    const rawScore = maxPossible > 0 ? (obtained / maxPossible) * 100 : 0
    const score = clampScore(rawScore)
    const coverage = completeness.perDimensionCoverage[dimId]

    const uniqueCues: string[] = []
    const supportingEvidence: EvidenceRef[] = []
    const seenQIds = new Set<string>()
    const sortedCues = [...cuesByDim[dimId]].sort((a, b) => b.weight - a.weight)

    for (const item of sortedCues) {
      if (!uniqueCues.includes(item.cue) && uniqueCues.length < 3) {
        uniqueCues.push(item.cue)
      }
      if (!seenQIds.has(item.ref.questionId) && supportingEvidence.length < 4) {
        seenQIds.add(item.ref.questionId)
        supportingEvidence.push(item.ref)
      }
      if (uniqueCues.length >= 3 && supportingEvidence.length >= 4) break
    }

    dimensions[dimId] = {
      dimensionId: dimId,
      score,
      band: getScoreBand(score),
      obtainedWeighted: Math.round(obtained * 100) / 100,
      maxWeighted: Math.round(maxPossible * 100) / 100,
      answeredQuestions: coverage.answered,
      totalQuestions: coverage.total,
      coverageRatio: coverage.ratio,
      supportingCues: uniqueCues,
      supportingEvidence,
    }
  }

  const orderedDimensions = DIMENSION_IDS.map((id) => dimensions[id]).sort(
    (a, b) => b.score - a.score,
  )

  const consistency = computeConsistency(answers, questionsById, consistencyPairs)
  const measurementConfidence = computeMeasurementConfidence(
    answers,
    questions,
    completeness,
    consistency,
  )

  const status: AssessmentScoringResult['status'] = completeness.isFullyComplete
    ? 'complete'
    : completeness.meetsMinimumRequirement
      ? 'partial'
      : 'insufficient'

  return {
    status,
    canGenerateReport: completeness.isFullyComplete,
    dimensions,
    orderedDimensions,
    completeness,
    consistency,
    measurementConfidence,
    computedAt: new Date().toISOString(),
  }
}

export function calculateOtherPerspectiveSummary(
  otherAnswers: Record<string, string>,
  mainAnswers: Record<string, string>,
  mainScoring: AssessmentScoringResult,
  otherQuestions: OtherPerspectiveQuestion[] = OTHER_PERSPECTIVE_QUESTIONS,
): OtherPerspectiveSummary {
  const obtained = createDimensionRecord(() => 0)
  const maxByDim = createDimensionRecord(() => 0)
  let answeredCount = 0

  for (const question of otherQuestions) {
    const choiceId = otherAnswers[question.id]
    const choice = question.choices.find((c) => c.id === choiceId)
    if (!choice) continue
    answeredCount += 1

    for (const dimId of question.dimensions) {
      const scoreVal = choice.dimensionScores[dimId]
      if (typeof scoreVal !== 'number') continue
      const maxScale = question.choices.reduce((max, c) => {
        const cand = c.dimensionScores[dimId] ?? 0
        return cand > max ? cand : max
      }, 0)
      if (maxScale <= 0) continue
      obtained[dimId] += scoreVal
      maxByDim[dimId] += maxScale
    }
  }

  const perceivedScores = createDimensionRecord(() => 0)
  const coveredDimensions = createDimensionRecord(() => false)
  for (const dimId of DIMENSION_IDS) {
    if (maxByDim[dimId] > 0) {
      coveredDimensions[dimId] = true
      perceivedScores[dimId] = clampScore((obtained[dimId] / maxByDim[dimId]) * 100)
    } else {
      coveredDimensions[dimId] = false
      perceivedScores[dimId] = 0
    }
  }

  const selfSubset = calculateSubsetScoresByFormats(mainAnswers, ['agreement', 'reflection'])
  const sitSubset = calculateSubsetScoresByFormats(mainAnswers, ['situational'])

  const triangulationRows: OtherPerspectiveTriangulationRow[] = DIMENSION_IDS.map((dimId) => {
    const def = DIMENSIONS_MAP[dimId]
    const selfScore = selfSubset[dimId].count > 0 ? selfSubset[dimId].score : mainScoring.dimensions[dimId].score
    const sitScore = sitSubset[dimId].count > 0 ? sitSubset[dimId].score : mainScoring.dimensions[dimId].score
    const perceivedScore = coveredDimensions[dimId] ? perceivedScores[dimId] : selfScore

    const maxSpread = Math.max(
      Math.abs(selfScore - perceivedScore),
      Math.abs(perceivedScore - sitScore),
      Math.abs(selfScore - sitScore),
    )

    let summary = 'Internal self-view, expected outward impression, and situational choices align closely.'
    if (maxSpread >= 18) {
      if (perceivedScore > selfScore + 15 && sitScore >= selfScore + 10) {
        summary =
          'You suspect others see more outward expression here than you consciously claim—and your situational choices echo that outward side.'
      } else if (perceivedScore < selfScore - 15) {
        summary =
          'Internally you rate this tendency strongly, yet you expect people who know you see a quieter or more guarded surface.'
      } else if (perceivedScore > sitScore + 15) {
        summary =
          'You imagine others perceive a stronger outward impression than your individual situational trade-offs indicate.'
      } else {
        summary =
          'Noticeable interplay between how you describe yourself privately, what you think others notice, and situational instincts.'
      }
    }

    return {
      dimensionId: dimId,
      dimensionName: def.name,
      selfDescriptionScore: selfScore,
      perceivedByOthersScore: perceivedScore,
      situationalBehaviourScore: sitScore,
      summary,
    }
  })

  const sortedGaps = [...triangulationRows].sort(
    (a, b) =>
      Math.abs(b.selfDescriptionScore - b.perceivedByOthersScore) -
      Math.abs(a.selfDescriptionScore - a.perceivedByOthersScore),
  )

  const biggestGap = sortedGaps[0]
  const closest = sortedGaps[sortedGaps.length - 1]

  const isComplete = answeredCount === otherQuestions.length && otherQuestions.length > 0

  const headlineObservation =
    !isComplete
      ? `Complete all ${otherQuestions.length} prompts to compare how you view yourself, how you believe others see you, and what your situational patterns suggest.`
      : biggestGap && Math.abs(biggestGap.selfDescriptionScore - biggestGap.perceivedByOthersScore) >= 16
        ? `Your widest perspective gap appears in ${biggestGap.dimensionName} (${Math.abs(biggestGap.selfDescriptionScore - biggestGap.perceivedByOthersScore)}-point spread between internal self-description and expected outward impression), while ${closest.dimensionName} stays closely aligned across all three views.`
        : 'Across most dimensions, how you describe yourself, how you suspect friends read you, and your situational instincts tell a remarkably consistent story.'

  const blindSideObservations: string[] = []
  for (const row of sortedGaps.slice(0, 3)) {
    const selfVsPerceived = row.selfDescriptionScore - row.perceivedByOthersScore
    if (Math.abs(selfVsPerceived) >= 15) {
      blindSideObservations.push(
        selfVsPerceived > 0
          ? `In ${row.dimensionName}, your private self-view (${row.selfDescriptionScore}) runs higher than what you expect others notice (${row.perceivedByOthersScore})—your internal process may stay quieter than people realize.`
          : `In ${row.dimensionName}, you expect others notice more outward signal (${row.perceivedByOthersScore}) than your private self-description claims (${row.selfDescriptionScore}).`,
      )
    }
  }

  if (blindSideObservations.length === 0) {
    blindSideObservations.push(
      'You appear to carry a steady read on how your internal tendencies translate into visible everyday behavior.',
    )
  }

  return {
    isComplete,
    answeredCount,
    totalQuestions: otherQuestions.length,
    perceivedScores,
    coveredDimensions,
    triangulationRows,
    headlineObservation,
    blindSideObservations,
  }
}
