import { DIMENSIONS_MAP } from '../data/dimensions.ts'
import { ASSESSMENT_QUESTIONS } from '../data/questions.ts'
import { analyzeProfileStructure, rankDimensionsTieAware } from './archetypeSelection.ts'
import {
  DIMENSION_IDS,
  type AssessmentQuestion,
  type AssessmentScoringResult,
  type DimensionId,
  type EvidenceRef,
  type HiddenPatternInsight,
  type IdentityCardData,
  type ParadoxInsight,
  type ReflectionRoomPrompt,
  type SelfVsBehaviourItem,
  type UncomfortableTruthItem,
} from '../types/assessment.ts'
import {
  calculateSubsetScoresByFormats,
  getChoiceNormalizedValueForDimension,
  getScoreBand,
  resolveChoice,
} from './scoring.ts'

function collectEvidence(
  answers: Record<string, string>,
  questionIds: string[],
  preferredDim: DimensionId,
  questionsById: Map<string, AssessmentQuestion>,
): EvidenceRef[] {
  const refs: EvidenceRef[] = []
  for (const qId of questionIds) {
    const q = questionsById.get(qId)
    if (!q) continue
    const choice = resolveChoice(q, answers[q.id])
    if (!choice) continue
    refs.push({
      questionId: q.id,
      order: q.order,
      dimensionId: q.dimensions.includes(preferredDim) ? preferredDim : q.primaryDimension,
      summaryCue: choice.patternCue,
    })
  }
  return refs
}

function getNormalizedChoiceScore(
  questionId: string,
  dimensionId: DimensionId,
  answers: Record<string, string>,
  questionsById: Map<string, AssessmentQuestion>,
): number | null {
  const q = questionsById.get(questionId)
  if (!q) return null
  const c = resolveChoice(q, answers[q.id])
  if (!c) return null
  const val = getChoiceNormalizedValueForDimension(q, c, dimensionId)
  if (!val || val.maxScale <= 0) return null
  return val.obtainedScale / val.maxScale
}

/**
 * 1. Personality Paradox Engine
 * Detects coexisting pulls across independence vs recognition, planning vs spontaneity,
 * social engagement vs solitude, and confidence vs uncertainty without labeling them invalid.
 * Only attaches questions whose selected choice strictly satisfied that pole.
 */
export function detectPersonalityParadoxes(
  answers: Record<string, string>,
  scoring: AssessmentScoringResult,
  questions: AssessmentQuestion[] = ASSESSMENT_QUESTIONS,
): ParadoxInsight[] {
  const questionsById = new Map(questions.map((q) => [q.id, q]))
  const paradoxes: ParadoxInsight[] = []

  // A. Independence vs External Recognition
  // Strictly requires internal values/curiosity (>=0.75) AND explicit praise/accountability preference (q08='c' or q22='c').
  const q14Self = getNormalizedChoiceScore('q14', 'self_perception', answers, questionsById)
  const q31Intrinsic = getNormalizedChoiceScore('q31', 'motivation', answers, questionsById)
  const q08Choice = answers.q08
  const q22Choice = answers.q22

  const indieTriggerIds: string[] = []
  if (q14Self !== null && q14Self >= 0.75) indieTriggerIds.push('q14')
  if (q31Intrinsic !== null && q31Intrinsic >= 0.75) indieTriggerIds.push('q31')

  const recognitionTriggerIds: string[] = []
  if (q08Choice === 'c') recognitionTriggerIds.push('q08')
  if (q22Choice === 'c') recognitionTriggerIds.push('q22')

  if (indieTriggerIds.length > 0 && recognitionTriggerIds.length > 0) {
    paradoxes.push({
      id: 'paradox_independence_recognition',
      title: 'Self-Directed Core Alongside External Sparks',
      axesLabel: 'Genuine competing preference · Independence vs. External Recognition',
      explanation:
        'Your responses pair autonomous personal values or unprompted curiosity with situational moments where visible wins or peer accountability noticeably sharpen your follow-through.',
      coexistenceNote:
        'Being intrinsically driven does not require operating in a vacuum—many autonomous thinkers use shared visibility strategically during monotonous stretches.',
      dimensions: ['self_perception', 'motivation'],
      evidence: collectEvidence(
        answers,
        [...indieTriggerIds, ...recognitionTriggerIds],
        'motivation',
        questionsById,
      ),
    })
  }

  // B. Planning vs Spontaneity
  const q04Plan = getNormalizedChoiceScore('q04', 'decision_making', answers, questionsById)
  const q25Backup = getNormalizedChoiceScore('q25', 'decision_making', answers, questionsById)
  const q23Instinct = getNormalizedChoiceScore('q23', 'decision_making', answers, questionsById)
  const q13Choice = answers.q13
  const q33Choice = answers.q33

  const planTriggerIds: string[] = []
  if (q04Plan !== null && q04Plan >= 0.75) planTriggerIds.push('q04')
  if (q25Backup !== null && q25Backup >= 0.75) planTriggerIds.push('q25')

  const spontaneousTriggerIds: string[] = []
  if (q23Instinct !== null && q23Instinct <= 0.25) spontaneousTriggerIds.push('q23')
  if (q13Choice === 'b') spontaneousTriggerIds.push('q13')
  if (q33Choice === 'b') spontaneousTriggerIds.push('q33')

  if (planTriggerIds.length > 0 && spontaneousTriggerIds.length > 0) {
    paradoxes.push({
      id: 'paradox_planning_spontaneity',
      title: 'Careful Forethought Paired With Swift Instinct',
      axesLabel: 'Context-dependent behavior · Planning vs. Spontaneity',
      explanation:
        'You value mapping consequences and preparing fallback steps, yet when specific opportunities appear under incomplete information, you still move decisively on gut momentum.',
      coexistenceNote:
        'Planning and spontaneity often divide by stakes rather than contradicting: thorough preparation frees you to improvise cleanly when speed matters.',
      dimensions: ['decision_making', 'adaptability'],
      evidence: collectEvidence(
        answers,
        [...planTriggerIds, ...spontaneousTriggerIds],
        'decision_making',
        questionsById,
      ),
    })
  }

  // C. Social Engagement vs Solitude Preference
  const q02Group = getNormalizedChoiceScore('q02', 'social_orientation', answers, questionsById)
  const q10Choice = answers.q10
  const q19Solitude = getNormalizedChoiceScore('q19', 'social_orientation', answers, questionsById)
  const q37SoloProcess = getNormalizedChoiceScore('q37', 'social_orientation', answers, questionsById)

  const socialEngageIds: string[] = []
  if (q02Group !== null && q02Group >= 0.75) socialEngageIds.push('q02')
  if (q10Choice === 'a') socialEngageIds.push('q10')

  const solitudeIds: string[] = []
  if (q19Solitude !== null && q19Solitude <= 0.25) solitudeIds.push('q19')
  if (q37SoloProcess !== null && q37SoloProcess <= 0.25) solitudeIds.push('q37')

  if (socialEngageIds.length > 0 && solitudeIds.length > 0) {
    paradoxes.push({
      id: 'paradox_social_solitude',
      title: 'Energized by People Yet Protective of Solitude',
      axesLabel: 'Genuine competing preference · Social Engagement vs. Solitude',
      explanation:
        'You gain genuine spark from lively group conversation while simultaneously needing deliberate, uninterrupted solo time to process complex challenges.',
      coexistenceNote:
        'This dual rhythm—often called situational ambiversion—simply means social energy and solitary clarity serve different psychological jobs for you.',
      dimensions: ['social_orientation'],
      evidence: collectEvidence(
        answers,
        [...socialEngageIds, ...solitudeIds],
        'social_orientation',
        questionsById,
      ),
    })
  }

  // D. Confidence vs Uncertainty
  const q39Observe = getNormalizedChoiceScore('q39', 'self_perception', answers, questionsById)
  const q28SecondGuess = getNormalizedChoiceScore('q28', 'self_perception', answers, questionsById)
  const q44Shift = getNormalizedChoiceScore('q44', 'self_perception', answers, questionsById)

  const convictionIds: string[] = []
  if (q14Self !== null && q14Self >= 0.75) convictionIds.push('q14')
  if (q39Observe !== null && q39Observe >= 0.75) convictionIds.push('q39')

  const uncertaintyIds: string[] = []
  if (q28SecondGuess !== null && q28SecondGuess <= 0.25) uncertaintyIds.push('q28')
  if (q44Shift !== null && q44Shift <= 0.25) uncertaintyIds.push('q44')

  if ((convictionIds.length > 0 || scoring.dimensions.decision_making.score >= 65) && uncertaintyIds.length > 0) {
    paradoxes.push({
      id: 'paradox_confidence_uncertainty',
      title: 'Clear Core Values Inside Shifting Self-Confidence',
      axesLabel: 'Self-perception vs. situational pull · Confidence vs. Uncertainty',
      explanation:
        'While you hold clear personal values or reflective self-awareness internally, external pushback or changing social circles can still trigger sudden self-questioning.',
      coexistenceNote:
        'Conviction and doubt commonly coexist in reflective people: caring deeply about getting things right creates openness alongside occasional hesitation.',
      dimensions: ['self_perception', 'decision_making'],
      evidence: collectEvidence(
        answers,
        [...convictionIds, ...uncertaintyIds],
        'self_perception',
        questionsById,
      ),
    })
  }

  // E. Cross-dimension curiosity vs daily predictability
  if (
    scoring.dimensions.cognitive_style.band === 'higher' &&
    scoring.dimensions.adaptability.band === 'lower'
  ) {
    paradoxes.push({
      id: 'paradox_curiosity_routine',
      title: 'Adventurous Mind Inside Structured Daily Habits',
      axesLabel: 'Genuine competing preference · Conceptual Exploration vs. Routine Stability',
      explanation:
        'You enjoy questioning systems and connecting abstract ideas, yet still perform most comfortably when real-world logistics stay steady and predictable.',
      coexistenceNote:
        'Predictable everyday routines often free mental bandwidth specifically so your mind has room to roam conceptually.',
      dimensions: ['cognitive_style', 'adaptability'],
      evidence: [
        ...scoring.dimensions.cognitive_style.supportingEvidence.slice(0, 2),
        ...scoring.dimensions.adaptability.supportingEvidence.slice(0, 2),
      ],
    })
  }

  // F. Incorporate notable consistency tensions ONLY when both items actively leaned away from Neutral
  for (const tension of scoring.consistency.notableTensions) {
    if (paradoxes.length >= 4) break
    const alreadyCovered = paradoxes.some((p) => p.dimensions.includes(tension.dimension))
    if (alreadyCovered) continue

    const qA = questions.find((item) => item.order === tension.questionOrders[0])
    const qB = questions.find((item) => item.order === tension.questionOrders[1])
    const normA = qA ? getNormalizedChoiceScore(qA.id, tension.dimension, answers, questionsById) : null
    const normB = qB ? getNormalizedChoiceScore(qB.id, tension.dimension, answers, questionsById) : null

    if (
      normA === null ||
      normB === null ||
      Math.abs(normA - 0.5) < 0.2 ||
      Math.abs(normB - 0.5) < 0.2
    ) {
      continue
    }

    paradoxes.push({
      id: `paradox_${tension.pairId}`,
      title: `Context-Responsive Pulls in ${DIMENSIONS_MAP[tension.dimension].name}`,
      axesLabel: `Context-dependent behavior · ${tension.topicLabel}`,
      explanation: tension.description,
      coexistenceNote:
        'Responses across general statements and concrete scenarios often diverge because human behavior responds to real situational stakes.',
      dimensions: [tension.dimension],
      evidence: [qA, qB]
        .filter((item): item is AssessmentQuestion => Boolean(item))
        .map((q) => {
          const c = resolveChoice(q, answers[q.id])
          return {
            questionId: q.id,
            order: q.order,
            dimensionId: tension.dimension,
            summaryCue: c?.patternCue ?? tension.topicLabel,
          }
        }),
    })
  }

  if (paradoxes.length === 0) {
    const primaryRanked = rankDimensionsTieAware(scoring)[0]
    paradoxes.push({
      id: 'paradox_integrated_balance',
      title: 'Consistent Thread Across Contexts',
      axesLabel: 'Self-statement vs. scenario alignment',
      explanation:
        'Across independence, planning, social recharge, and confidence, your selections rarely pulled in sharp opposing directions.',
      coexistenceNote:
        'Steady alignment simply means your habits currently translate smoothly across contexts; subtle situational pulls may still emerge under unfamiliar stress.',
      dimensions: [primaryRanked.dimensionId],
      evidence: primaryRanked.supportingEvidence.slice(0, 3),
    })
  }

  return paradoxes.slice(0, 4)
}

/**
 * 2. Self vs Behaviour Analysis
 * Compares direct self-description items (agreement + reflection) against situational choices.
 */
export function analyzeSelfVsBehaviour(
  answers: Record<string, string>,
  questions: AssessmentQuestion[] = ASSESSMENT_QUESTIONS,
): SelfVsBehaviourItem[] {
  const selfSubset = calculateSubsetScoresByFormats(answers, ['agreement', 'reflection'], questions)
  const situationalSubset = calculateSubsetScoresByFormats(answers, ['situational'], questions)

  const hasSubsetData = DIMENSION_IDS.some(
    (id) => selfSubset[id].count > 0 && situationalSubset[id].count > 0,
  )
  if (!hasSubsetData) return []

  const items: SelfVsBehaviourItem[] = DIMENSION_IDS.map((dimId) => {
    const def = DIMENSIONS_MAP[dimId]
    const selfData = selfSubset[dimId]
    const sitData = situationalSubset[dimId]
    const selfScore = selfData.score
    const sitScore = sitData.score
    const diff = selfScore - sitScore
    const gap = Math.abs(diff)

    let relation: SelfVsBehaviourItem['relation'] = 'aligned'
    if (diff >= 14) relation = 'self-higher'
    else if (diff <= -14) relation = 'situational-higher'

    let explanation = `Your direct statements (${selfScore}) and situational choices (${sitScore}) reinforce one another closely in ${def.name.toLowerCase()}.`
    if (relation === 'self-higher') {
      explanation = `In general statements you describe leaning toward ${def.highPoleLabel.toLowerCase()} (${selfScore}), while under concrete scenario trade-offs your answers tilt slightly more toward ${def.lowPoleLabel.toLowerCase()} (${sitScore}).`
    } else if (relation === 'situational-higher') {
      explanation = `When responding to concrete scenarios you select more ${def.highPoleLabel.toLowerCase()} actions (${sitScore}) than your broad self-descriptions suggest (${selfScore}).`
    }

    return {
      dimensionId: dimId,
      dimensionName: def.name,
      selfDescriptionScore: selfScore,
      situationalScore: sitScore,
      gap,
      relation,
      explanation,
      selfEvidence: selfData.evidence.slice(0, 2),
      situationalEvidence: sitData.evidence.slice(0, 2),
    }
  })

  return items.sort((a, b) => b.gap - a.gap)
}

/**
 * 3. Hidden Pattern Detection
 * Predefined, transparent multi-dimension rule checks with accessible plain-English basis & evidence.
 */
export function detectHiddenPatterns(
  scoring: AssessmentScoringResult,
  selfVsBehaviour: SelfVsBehaviourItem[] = [],
): HiddenPatternInsight[] {
  const d = scoring.dimensions
  const patterns: HiddenPatternInsight[] = []

  if (
    d.cognitive_style.score >= 62 &&
    d.decision_making.score >= 62 &&
    d.social_orientation.score <= 44
  ) {
    patterns.push({
      id: 'hp_quiet_strategist',
      title: 'Private Synthesis Before Visible Action',
      ruleExpression: `High Cognitive Style (${d.cognitive_style.score}) + High Decision-Making (${d.decision_making.score}) + Solitary Social Orientation (${d.social_orientation.score})`,
      insight:
        'Your responses suggest you do your sharpest strategic thinking away from group noise—connecting ideas quietly and vetting contingencies before speaking up.',
      dimensions: ['cognitive_style', 'decision_making', 'social_orientation'],
      evidence: [
        ...d.cognitive_style.supportingEvidence.slice(0, 2),
        ...d.decision_making.supportingEvidence.slice(0, 1),
        ...d.social_orientation.supportingEvidence.slice(0, 1),
      ],
    })
  }

  if (d.motivation.score >= 62 && d.emotional_patterns.score <= 45) {
    patterns.push({
      id: 'hp_driven_silent_strain',
      title: 'Persistent Outward Drive Under Lingering Setback Weight',
      ruleExpression: `High Motivation (${d.motivation.score}) paired with Visceral Emotional Patterns (${d.emotional_patterns.score})`,
      insight:
        'Even when disappointments linger emotionally, your forward drive keeps pushing you ahead—at times masking quiet exhaustion beneath productive effort.',
      dimensions: ['motivation', 'emotional_patterns'],
      evidence: [
        ...d.motivation.supportingEvidence.slice(0, 2),
        ...d.emotional_patterns.supportingEvidence.slice(0, 2),
      ],
    })
  }

  if (d.motivation.score >= 60 && d.self_perception.score <= 38) {
    patterns.push({
      id: 'hp_inspired_uneven_followthrough',
      title: 'High Inspiration Paired With Uneven Follow-Through',
      ruleExpression: `Strong Motivation (${d.motivation.score}) paired with Shifting Self-Perception (${d.self_perception.score})`,
      insight:
        'You bring strong curiosity and ambitious spark toward goals, yet daily routines or intention-to-action habits appear noticeably harder to hold steady once initial momentum fades.',
      dimensions: ['motivation', 'self_perception'],
      evidence: [
        ...d.motivation.supportingEvidence.slice(0, 2),
        ...d.self_perception.supportingEvidence.slice(0, 2),
      ],
    })
  }

  if (d.emotional_patterns.score >= 62 && d.interpersonal_tendencies.score <= 46) {
    patterns.push({
      id: 'hp_guarded_empath',
      title: 'Perceptive Empathy With Guarded Boundaries',
      ruleExpression: `High Emotional Awareness (${d.emotional_patterns.score}) + Guarded Interpersonal Style (${d.interpersonal_tendencies.score})`,
      insight:
        'You pick up on others’ emotional shifts sensitively, yet remain self-reliant or selective before extending close relational trust.',
      dimensions: ['emotional_patterns', 'interpersonal_tendencies'],
      evidence: [
        ...d.emotional_patterns.supportingEvidence.slice(0, 2),
        ...d.interpersonal_tendencies.supportingEvidence.slice(0, 2),
      ],
    })
  }

  if (d.decision_making.score <= 44 && d.adaptability.score >= 62) {
    patterns.push({
      id: 'hp_agile_improviser',
      title: 'Momentum-Based Problem Solving in Uncertainty',
      ruleExpression: `Intuitive Decision-Making (${d.decision_making.score}) + High Adaptability (${d.adaptability.score})`,
      insight:
        'You handle ambiguous territory by moving swiftly and recalibrating from live feedback rather than waiting for exhaustive blueprints.',
      dimensions: ['decision_making', 'adaptability'],
      evidence: [
        ...d.decision_making.supportingEvidence.slice(0, 2),
        ...d.adaptability.supportingEvidence.slice(0, 2),
      ],
    })
  }

  if (d.social_orientation.score >= 62 && d.self_perception.score >= 62) {
    patterns.push({
      id: 'hp_anchored_connector',
      title: 'Socially Engaged Without Losing Internal Anchor',
      ruleExpression: `High Social Orientation (${d.social_orientation.score}) + Grounded Self-Perception (${d.self_perception.score})`,
      insight:
        'Lively group dynamics energize you without easily pulling you away from your core priorities or sense of personal direction.',
      dimensions: ['social_orientation', 'self_perception'],
      evidence: [
        ...d.social_orientation.supportingEvidence.slice(0, 2),
        ...d.self_perception.supportingEvidence.slice(0, 2),
      ],
    })
  }

  if (
    d.cognitive_style.score >= 60 &&
    d.interpersonal_tendencies.score >= 60 &&
    d.emotional_patterns.score >= 60
  ) {
    patterns.push({
      id: 'hp_reflective_translator',
      title: 'Bridge Between Logic and Human Context',
      ruleExpression: `High Cognitive Style (${d.cognitive_style.score}) + High Interpersonal (${d.interpersonal_tendencies.score}) + High Emotional Awareness (${d.emotional_patterns.score})`,
      insight:
        'Combining intellectual curiosity with emotional steadiness and perspective-taking helps you translate tense disagreements into calmer dialogue.',
      dimensions: ['cognitive_style', 'interpersonal_tendencies', 'emotional_patterns'],
      evidence: [
        ...d.cognitive_style.supportingEvidence.slice(0, 1),
        ...d.interpersonal_tendencies.supportingEvidence.slice(0, 2),
        ...d.emotional_patterns.supportingEvidence.slice(0, 1),
      ],
    })
  }

  const largeContextGaps = selfVsBehaviour.filter(
    (item) =>
      item.gap >= 24 &&
      getScoreBand(item.selfDescriptionScore) !== getScoreBand(item.situationalScore),
  )
  if (largeContextGaps.length >= 2) {
    const firstGap = largeContextGaps[0]
    const secondGap = largeContextGaps[1]
    patterns.push({
      id: 'hp_context_shifting_profile',
      title: 'Strong Contrast Between Self-Story and Situational Instincts',
      ruleExpression: `2+ wide Self-vs-Behaviour gaps (${firstGap.dimensionName}: ${firstGap.gap} pts, ${secondGap.dimensionName}: ${secondGap.gap} pts)`,
      insight:
        'Your abstract self-descriptions and concrete scenario choices pull in notably different directions—pointing to strongly situation-dependent habits that average scores alone can hide.',
      dimensions: [firstGap.dimensionId, secondGap.dimensionId],
      evidence: [...firstGap.selfEvidence.slice(0, 1), ...firstGap.situationalEvidence.slice(0, 1), ...secondGap.situationalEvidence.slice(0, 1)],
    })
  }

  if (patterns.length === 0) {
    const ranked = rankDimensionsTieAware(scoring)
    const top1 = ranked[0]
    const top2 = ranked[1]
    patterns.push({
      id: 'hp_balanced_blend',
      title: 'Contextual Multi-Pole Flexibility',
      ruleExpression: `Balanced range anchored by ${DIMENSIONS_MAP[top1.dimensionId].name} (${top1.score}) and ${DIMENSIONS_MAP[top2.dimensionId].name} (${top2.score})`,
      insight:
        'No extreme two-trait bottleneck dominates your profile—your combination points toward moderate situational adjustments rather than rigid habits.',
      dimensions: [top1.dimensionId, top2.dimensionId],
      evidence: [
        ...top1.supportingEvidence.slice(0, 2),
        ...top2.supportingEvidence.slice(0, 2),
      ],
    })
  }

  return patterns.slice(0, 4)
}

/**
 * 4. The Uncomfortable Truth
 * Focuses strictly on high-evidence behavioral friction & self-vs-behaviour divergences—
 * distinct from Blind Spots (which cover general strength trade-offs)—and suppresses cleanly
 * when evidence or response differentiation is weak.
 */
export function buildUncomfortableTruths(
  scoring: AssessmentScoringResult,
  selfVsBehaviour: SelfVsBehaviourItem[],
): UncomfortableTruthItem[] {
  // Suppress speculative friction insights whenever confidence is tentative
  // (e.g. incomplete assessment, flat identical answers, or middle-option clustering)
  if (scoring.measurementConfidence.level === 'tentative') {
    return []
  }

  const directionalGap = selfVsBehaviour.find(
    (item) =>
      item.gap >= 25 &&
      getScoreBand(item.selfDescriptionScore) !== getScoreBand(item.situationalScore),
  )

  const d = scoring.dimensions
  const truths: UncomfortableTruthItem[] = []
  const avgScore =
    scoring.orderedDimensions.reduce((sum, item) => sum + item.score, 0) /
    Math.max(1, scoring.orderedDimensions.length)

  // 1. Wide Self vs Behaviour divergence (cross-band & >=25 pts, distinct from Blind Spots)
  if (directionalGap) {
    truths.push({
      id: 'ut_self_story_gap',
      title: `Your Self-Image Around ${directionalGap.dimensionName} Diverges From Daily Trade-Offs`,
      observation:
        directionalGap.relation === 'self-higher'
          ? `In broad reflection you view yourself leaning higher on ${directionalGap.dimensionName.toLowerCase()} (${directionalGap.selfDescriptionScore}), yet under real-world scenario friction your choices drop ${directionalGap.gap} points (${directionalGap.situationalScore}).`
          : `Under concrete scenario pressure your instincts lean noticeably stronger on ${directionalGap.dimensionName.toLowerCase()} (${directionalGap.situationalScore}) than your internal self-description recognizes (${directionalGap.selfDescriptionScore}).`,
      reframe:
        'Notice this week which specific stressor or social expectation separates how you intend to act from what actually happens.',
      dimensions: [directionalGap.dimensionId],
      evidence: [...directionalGap.selfEvidence, ...directionalGap.situationalEvidence].slice(0, 3),
    })
  }

  // 2. High Drive with Low Emotional Recovery
  if (d.motivation.score >= 65 && d.emotional_patterns.score <= 42) {
    truths.push({
      id: 'ut_unprocessed_carryover',
      title: 'Output Can Mask Unprocessed Setbacks',
      observation:
        'Because your drive stays high while emotional setbacks linger longer underneath, pushing straight into the next goal may temporarily hide exhaustion that later spills into unrelated interactions.',
      reframe:
        'Pausing briefly to name disappointment plainly takes less bandwidth than carrying it silently.',
      dimensions: ['motivation', 'emotional_patterns'],
      evidence: [
        ...d.motivation.supportingEvidence.slice(0, 1),
        ...d.emotional_patterns.supportingEvidence.slice(0, 2),
      ],
    })
  }

  // 3. High Curiosity / Adaptability paired with Low Intention-Action Alignment
  if (
    (d.cognitive_style.score >= 70 || d.adaptability.score >= 70) &&
    d.self_perception.score <= 40
  ) {
    truths.push({
      id: 'ut_novelty_drift',
      title: 'Keeping Options Open Can Disguise Commitment Drift',
      observation:
        'Strong curiosity and comfort shifting gears make pivoting look effortless, yet low intention–action alignment suggests fresh possibilities may occasionally rescue you from finishing slower commitments.',
      reframe:
        'Pick one small personal commitment to keep strictly non-negotiable through a boring stretch.',
      dimensions: ['self_perception', 'adaptability'],
      evidence: [
        ...d.self_perception.supportingEvidence.slice(0, 2),
        ...d.adaptability.supportingEvidence.slice(0, 1),
      ],
    })
  }

  // 4. Low Adaptability Friction Under Surprise
  if (d.adaptability.score <= 34) {
    truths.push({
      id: 'ut_rigidity_cost',
      title: 'Control Keeps Things Predictable—Until Real Life Breaks Script',
      observation:
        'Strong reliance on familiar structures creates steady efficiency in calm seasons, yet when outside events collapse a plan, holding onto the original blueprint can turn temporary frustration into avoidable gridlock.',
      reframe:
        'Separate the core goal from the original method so one change doesn’t derail your whole day.',
      dimensions: ['adaptability'],
      evidence: d.adaptability.supportingEvidence.slice(0, 3),
    })
  }

  // 5. High Social Orientation outpacing quiet boundary clarity
  if (d.social_orientation.score >= 68 && d.self_perception.score <= 55) {
    truths.push({
      id: 'ut_room_echo',
      title: 'Social Momentum Can Speak Louder Than Private Priorities',
      observation:
        'Feeling energized by group dynamics while holding moderate or fluid internal clarity makes it easy to overcommit in lively rooms before quietly realizing later that your schedule belongs to everyone else.',
      reframe:
        'Practice saying "Let me sleep on that and confirm tomorrow" before agreeing to new commitments.',
      dimensions: ['social_orientation', 'self_perception'],
      evidence: [
        ...d.social_orientation.supportingEvidence.slice(0, 2),
        ...d.self_perception.supportingEvidence.slice(0, 1),
      ],
    })
  }

  // 6. Broad High-Threshold Pressure (e.g., P07 all high >= 78)
  if (avgScore >= 76 && d.self_perception.score >= 75) {
    truths.push({
      id: 'ut_everything_high_standard',
      title: 'High Standards Across Every Domain Leave Little Margin for Normal Off-Days',
      observation:
        'Scoring high across nearly every dimension—curiosity, planning, persistence, empathy, and self-monitoring—can quietly turn into an unspoken expectation that you should stay composed and sharp in every situation.',
      reframe:
        'Notice where dropping one standard to "good enough" frees room for genuine rest.',
      dimensions: ['self_perception', 'motivation'],
      evidence: [
        ...d.self_perception.supportingEvidence.slice(0, 2),
        ...d.motivation.supportingEvidence.slice(0, 1),
      ],
    })
  }

  // 7. Strict Guardedness
  if (d.interpersonal_tendencies.score <= 36) {
    truths.push({
      id: 'ut_guarded_distance',
      title: 'Protecting Against Letdowns Also Filters Out Earned Support',
      observation:
        'Keeping guards raised or insisting on carrying tasks alone spares short-term disappointment, yet over time it leaves teammates and close friends uncertain how to actually stand alongside you.',
      reframe:
        'Test sharing one small, low-risk responsibility rather than waiting until full trust feels risk-free.',
      dimensions: ['interpersonal_tendencies'],
      evidence: d.interpersonal_tendencies.supportingEvidence.slice(0, 3),
    })
  }

  return truths.slice(0, 3)
}

/**
 * 6. Reflection Room — 5 bespoke reflection prompts tied to user's specific assessment profile
 */
export function buildReflectionRoomPrompts(
  scoring: AssessmentScoringResult,
  paradoxes: ParadoxInsight[],
  selfVsBehaviour: SelfVsBehaviourItem[],
  uncomfortableTruths: UncomfortableTruthItem[],
): ReflectionRoomPrompt[] {
  const analysis = analyzeProfileStructure(scoring)
  const top = analysis.ranked[0]
  const topDef = DIMENSIONS_MAP[top.dimensionId]
  const low = analysis.lowestAnchor
  const lowDef = DIMENSIONS_MAP[low.dimensionId]
  const widestGap = selfVsBehaviour[0]
  const mainParadox = paradoxes[0]
  const mainTruth = uncomfortableTruths[0]

  return [
    {
      id: 'rr_1_strength_edge',
      topic:
        analysis.structure === 'lower-pole'
          ? `Grounded Edge: ${lowDef.name}`
          : `Leading Strength: ${topDef.name}`,
      question:
        analysis.structure === 'lower-pole'
          ? `Your profile anchors toward ${lowDef.lowPoleLabel.toLowerCase()} in ${lowDef.name.toLowerCase()} (${low.score}/100). Where has trusting this quieter preference protected your clarity—and where might intentionally testing the opposite gear help?`
          : `Your highest score leaned toward ${topDef.name.toLowerCase()} (${top.score}/100). When has relying on ${topDef.highPoleLabel.toLowerCase()} helped you most—and when has leaning too hard on that exact strength created friction?`,
      basisNote:
        analysis.structure === 'lower-pole'
          ? `Based on ${lowDef.name} (${low.score}/100)`
          : `Based on ${topDef.name} (${top.score}/100)`,
      dimensions: [analysis.structure === 'lower-pole' ? low.dimensionId : top.dimensionId],
      evidence: (analysis.structure === 'lower-pole' ? low : top).supportingEvidence.slice(0, 2),
    },
    {
      id: 'rr_2_paradox',
      topic: mainParadox ? `Paradox: ${mainParadox.title}` : 'Coexisting Pulls',
      question: mainParadox
        ? `Your answers highlighted a pull around "${mainParadox.title.toLowerCase()}". What usually decides which side takes the wheel for you in daily life?`
        : 'Where do you notice yourself responding differently in private thoughts versus public settings?',
      basisNote: mainParadox ? mainParadox.axesLabel : 'Pattern balance',
      dimensions: mainParadox ? mainParadox.dimensions : [top.dimensionId],
      evidence: mainParadox ? mainParadox.evidence.slice(0, 2) : [],
    },
    {
      id: 'rr_3_self_vs_behaviour',
      topic: widestGap ? `Self vs. Behaviour: ${widestGap.dimensionName}` : 'Everyday Consistency',
      question:
        widestGap && widestGap.gap >= 12
          ? `In ${widestGap.dimensionName.toLowerCase()}, your direct self-description (${widestGap.selfDescriptionScore}) differed from your scenario choices (${widestGap.situationalScore}). Which version feels more like your values, and which reflects how real pressure shapes you?`
          : widestGap
            ? `Your self-description and scenario choices aligned closely in ${widestGap.dimensionName.toLowerCase()}. When did you intentionally cultivate that habit rather than drifting into it?`
            : 'When have your spontaneous reactions in a busy week surprised your quieter beliefs about yourself?',
      basisNote: widestGap
        ? `Self ${widestGap.selfDescriptionScore} vs. Scenario ${widestGap.situationalScore}`
        : 'Pattern coherence',
      dimensions: widestGap ? [widestGap.dimensionId] : [top.dimensionId],
      evidence: widestGap ? [...widestGap.selfEvidence, ...widestGap.situationalEvidence].slice(0, 2) : [],
    },
    {
      id: 'rr_4_uncomfortable_truth',
      topic: mainTruth ? mainTruth.title : 'Blind-Spot Check',
      question: mainTruth
        ? `Thinking honestly about "${mainTruth.title.toLowerCase()}": can you recall one moment from the past month where that pattern quietly played out?`
        : 'What small habit do you rationalize under stress that you would gently question in a close friend?',
      basisNote: mainTruth ? 'Grounded in supporting response patterns' : 'Open self-check',
      dimensions: mainTruth ? mainTruth.dimensions : [low.dimensionId],
      evidence: mainTruth ? mainTruth.evidence.slice(0, 2) : [],
    },
    {
      id: 'rr_5_quiet_pole',
      topic: `Quiet Pole: ${lowDef.name}`,
      question: `Your orientation in ${lowDef.name.toLowerCase()} sat toward ${lowDef.lowPoleLabel.toLowerCase()} (${low.score}/100). What does this quieter preference protect for you right now—and is there one small experiment worth trying on the opposite side?`,
      basisNote: `Based on ${lowDef.name} (${low.score}/100)`,
      dimensions: [low.dimensionId],
      evidence: low.supportingEvidence.slice(0, 2),
    },
  ]
}

function formatIdentityPoleLabel(score: number, band: 'lower' | 'moderate' | 'higher', dimId: DimensionId): string {
  const def = DIMENSIONS_MAP[dimId]
  if (band === 'lower') return def.lowPoleLabel
  if (band === 'higher') return def.highPoleLabel
  if (score >= 56) return `Balanced · Leans ${def.highPoleLabel.toLowerCase()}`
  if (score <= 44) return `Balanced · Leans ${def.lowPoleLabel.toLowerCase()}`
  return 'Balanced Middle Range'
}

/**
 * 7. Personality Identity Card (privacy-safe shareable summary)
 */
export function buildIdentityCard(
  archetypeTitle: string,
  archetypeSubtitle: string,
  scoring: AssessmentScoringResult,
  assessmentDateIso?: string,
): IdentityCardData {
  const analysis = analyzeProfileStructure(scoring)
  const highest = analysis.ranked[0]
  const lowest = analysis.lowestAnchor

  const prominentSource =
    analysis.structure === 'lower-pole'
      ? [...analysis.ranked].reverse().slice(0, 3)
      : analysis.ranked.slice(0, 3)

  const topThreeDimensions = prominentSource.map((dim) => {
    const def = DIMENSIONS_MAP[dim.dimensionId]
    return {
      dimensionId: dim.dimensionId,
      name: def.name,
      score: dim.score,
      poleLabel: formatIdentityPoleLabel(dim.score, dim.band, dim.dimensionId),
    }
  })

  const topDef = DIMENSIONS_MAP[highest.dimensionId]
  const lowDef = DIMENSIONS_MAP[lowest.dimensionId]
  const isBalanced = analysis.structure.startsWith('balanced')
  const interestingTendency = isBalanced
    ? `Keeps a measured ${scoring.orderedDimensions[7].score}–${scoring.orderedDimensions[0].score} balance across dimensions, tilting subtly toward ${topDef.name.toLowerCase()} (${highest.score}) and quieter pacing in ${lowDef.name.toLowerCase()} (${lowest.score}).`
    : ((analysis.structure === 'lower-pole' ? lowest : highest).supportingCues.find(
        (cue) => !cue.toLowerCase().includes('shared summary'),
      ) ?? archetypeSubtitle)

  const rawDate = assessmentDateIso || scoring.computedAt
  const parsedDate = new Date(rawDate)
  const formattedDate = Number.isNaN(parsedDate.getTime())
    ? new Date().toLocaleDateString()
    : parsedDate.toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })

  return {
    profileTitle: archetypeTitle,
    shortDescription: archetypeSubtitle,
    topThreeDimensions,
    interestingTendency,
    assessmentDate: formattedDate,
  }
}
