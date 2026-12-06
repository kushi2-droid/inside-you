import { DIMENSIONS_MAP } from '../data/dimensions.ts'
import { OTHER_PERSPECTIVE_QUESTIONS } from '../data/otherPerspectiveQuestions.ts'
import { ASSESSMENT_QUESTIONS } from '../data/questions.ts'
import { analyzeProfileStructure } from './archetypeSelection.ts'
import { generatePersonalizedReport } from './interpretation.ts'
import {
  calculateAssessmentScores,
  calculateOtherPerspectiveSummary,
  getChoiceNormalizedValueForDimension,
} from './scoring.ts'
import {
  DIMENSION_IDS,
  type AssessmentQuestion,
  type AssessmentScoringResult,
  type DimensionId,
  type OtherPerspectiveSummary,
  type PersonalizedProfileReport,
} from '../types/assessment.ts'

export interface SyntheticProfileSpec {
  id: string
  code: string
  name: string
  description: string
  /** Target tendencies (0..1 per dimension) guiding deterministic answer selection */
  dimensionTargets: Record<DimensionId, number>
  /** Optional format-level override for self-description (agreement/reflection) vs situational scenarios */
  selfTargets?: Partial<Record<DimensionId, number>>
  situationalTargets?: Partial<Record<DimensionId, number>>
  /** Optional per-question choice overrides (for testing exact paradox/context combinations) */
  questionOverrides?: Record<string, string>
  /** Optional Other Perspective expected impression targets */
  otherPerspectiveTargets?: Partial<Record<DimensionId, number>>
  /** Controlled deterministic jitter amplitude (0..0.25) */
  noiseAmplitude?: number
  seed: number
}

export interface SyntheticProfileResult {
  isSynthetic: true
  spec: SyntheticProfileSpec
  answers: Record<string, string>
  otherPerspectiveAnswers: Record<string, string>
  scoring: AssessmentScoringResult
  report: PersonalizedProfileReport
  otherPerspectiveSummary: OtherPerspectiveSummary
  primaryDimension: DimensionId
  secondaryDimension: DimensionId
  lowestDimension: DimensionId
  supportingQuestionIds: string[]
}

// Deterministic Mulberry32 PRNG so synthetic runs are 100% reproducible
function createSeededRng(seed: number): () => number {
  let state = seed >>> 0
  return () => {
    state += 0x6d2b79f5
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function clamp01(val: number): number {
  return Math.max(0, Math.min(1, val))
}

function selectAnswerForQuestion(
  question: AssessmentQuestion,
  spec: SyntheticProfileSpec,
  rng: () => number,
): string {
  const override = spec.questionOverrides?.[question.id]
  if (override && question.choices.some((c) => c.id === override)) {
    return override
  }

  const formatTargets =
    question.format === 'situational' ? spec.situationalTargets : spec.selfTargets
  const noiseAmp = spec.noiseAmplitude ?? 0.08
  const noise = (rng() - 0.5) * 2 * noiseAmp

  let bestChoiceId = question.choices[0].id
  let bestError = Number.POSITIVE_INFINITY

  for (const choice of question.choices) {
    let totalWeightedError = 0
    let totalWeight = 0

    for (const dimId of question.dimensions) {
      const weight = question.scoringWeights[dimId] ?? 0
      if (weight <= 0) continue

      const contrib = getChoiceNormalizedValueForDimension(question, choice, dimId)
      if (!contrib || contrib.maxScale <= 0) continue

      const actualNorm = contrib.obtainedScale / contrib.maxScale
      const baseTarget = formatTargets?.[dimId] ?? spec.dimensionTargets[dimId]
      const targetNorm = clamp01(baseTarget + noise)

      totalWeightedError += weight * Math.abs(actualNorm - targetNorm)
      totalWeight += weight
    }

    const avgError = totalWeight > 0 ? totalWeightedError / totalWeight : 0
    if (avgError < bestError) {
      bestError = avgError
      bestChoiceId = choice.id
    }
  }

  return bestChoiceId
}

function selectOtherPerspectiveAnswers(
  spec: SyntheticProfileSpec,
  rng: () => number,
): Record<string, string> {
  const answers: Record<string, string> = {}
  const targets = spec.otherPerspectiveTargets ?? spec.dimensionTargets

  for (const question of OTHER_PERSPECTIVE_QUESTIONS) {
    const noise = (rng() - 0.5) * 0.1
    let bestChoiceId = question.choices[0].id
    let bestError = Number.POSITIVE_INFINITY

    for (const choice of question.choices) {
      let errSum = 0
      let count = 0
      for (const dimId of question.dimensions) {
        const val = choice.dimensionScores[dimId]
        if (typeof val !== 'number') continue
        const maxScale = question.choices.reduce(
          (m, c) => Math.max(m, c.dimensionScores[dimId] ?? 0),
          0,
        )
        if (maxScale <= 0) continue
        const actualNorm = val / maxScale
        const target = clamp01((targets[dimId] ?? spec.dimensionTargets[dimId]) + noise)
        errSum += Math.abs(actualNorm - target)
        count += 1
      }
      const avgErr = count > 0 ? errSum / count : 0
      if (avgErr < bestError) {
        bestError = avgErr
        bestChoiceId = choice.id
      }
    }

    answers[question.id] = bestChoiceId
  }

  return answers
}

export const SYNTHETIC_PROFILE_SPECS: SyntheticProfileSpec[] = [
  {
    id: 'syn_01',
    code: 'P01',
    name: 'Analytical, Reserved & Independent',
    description: 'High investigative analysis and self-reliance; restores energy in solitude.',
    seed: 101,
    dimensionTargets: {
      cognitive_style: 0.9,
      social_orientation: 0.12,
      emotional_patterns: 0.62,
      decision_making: 0.82,
      motivation: 0.72,
      interpersonal_tendencies: 0.28,
      adaptability: 0.45,
      self_perception: 0.84,
    },
  },
  {
    id: 'syn_02',
    code: 'P02',
    name: 'Socially Expansive & Emotionally Expressive',
    description: 'Energized by crowds and open warmth; reacts expressively in the moment.',
    seed: 102,
    dimensionTargets: {
      cognitive_style: 0.58,
      social_orientation: 0.92,
      emotional_patterns: 0.25,
      decision_making: 0.35,
      motivation: 0.6,
      interpersonal_tendencies: 0.84,
      adaptability: 0.82,
      self_perception: 0.5,
    },
  },
  {
    id: 'syn_03',
    code: 'P03',
    name: 'Reflective, Cautious & Emotionally Aware',
    description: 'High emotional regulation, empathy, careful deliberation, and steady routine.',
    seed: 103,
    dimensionTargets: {
      cognitive_style: 0.68,
      social_orientation: 0.36,
      emotional_patterns: 0.9,
      decision_making: 0.85,
      motivation: 0.56,
      interpersonal_tendencies: 0.78,
      adaptability: 0.25,
      self_perception: 0.86,
    },
  },
  {
    id: 'syn_04',
    code: 'P04',
    name: 'Highly Persistent & Achievement-Oriented',
    description: 'Sustained long-horizon grit, structured planning, and clear personal standards.',
    seed: 104,
    dimensionTargets: {
      cognitive_style: 0.62,
      social_orientation: 0.48,
      emotional_patterns: 0.6,
      decision_making: 0.78,
      motivation: 0.94,
      interpersonal_tendencies: 0.55,
      adaptability: 0.58,
      self_perception: 0.84,
    },
  },
  {
    id: 'syn_05',
    code: 'P05',
    name: 'Balanced Across Most Dimensions',
    description: 'Moderate, context-calibrated choices sitting near the middle band.',
    seed: 105,
    noiseAmplitude: 0.04,
    dimensionTargets: {
      cognitive_style: 0.52,
      social_orientation: 0.5,
      emotional_patterns: 0.51,
      decision_making: 0.49,
      motivation: 0.53,
      interpersonal_tendencies: 0.5,
      adaptability: 0.51,
      self_perception: 0.48,
    },
  },
  {
    id: 'syn_06',
    code: 'P06',
    name: 'Low-Pole Tendencies Across Most Dimensions',
    description: 'Concrete, solitary, intuitive, pace-protective, autonomous, and routine-anchored.',
    seed: 106,
    dimensionTargets: {
      cognitive_style: 0.14,
      social_orientation: 0.15,
      emotional_patterns: 0.18,
      decision_making: 0.15,
      motivation: 0.16,
      interpersonal_tendencies: 0.18,
      adaptability: 0.15,
      self_perception: 0.22,
    },
  },
  {
    id: 'syn_07',
    code: 'P07',
    name: 'High-Pole Tendencies Across Most Dimensions',
    description: 'Broadly investigative, collaborative, regulated, planned, persistent, and adaptive.',
    seed: 107,
    dimensionTargets: {
      cognitive_style: 0.9,
      social_orientation: 0.86,
      emotional_patterns: 0.88,
      decision_making: 0.86,
      motivation: 0.9,
      interpersonal_tendencies: 0.88,
      adaptability: 0.86,
      self_perception: 0.89,
    },
  },
  {
    id: 'syn_08',
    code: 'P08',
    name: 'Strongly Context-Dependent Behaviour',
    description: 'High self-reported steadiness contrasted sharply against situational reactivity.',
    seed: 108,
    dimensionTargets: {
      cognitive_style: 0.55,
      social_orientation: 0.55,
      emotional_patterns: 0.55,
      decision_making: 0.55,
      motivation: 0.55,
      interpersonal_tendencies: 0.55,
      adaptability: 0.55,
      self_perception: 0.55,
    },
    selfTargets: {
      cognitive_style: 0.88,
      social_orientation: 0.82,
      emotional_patterns: 0.85,
      decision_making: 0.86,
      self_perception: 0.84,
    },
    situationalTargets: {
      cognitive_style: 0.22,
      social_orientation: 0.18,
      emotional_patterns: 0.2,
      decision_making: 0.18,
      self_perception: 0.22,
    },
  },
  {
    id: 'syn_09',
    code: 'P09',
    name: 'High Independence With Desire for Recognition',
    description: 'Autonomous personal values paired with situational responsiveness to praise and peer milestones.',
    seed: 109,
    dimensionTargets: {
      cognitive_style: 0.72,
      social_orientation: 0.58,
      emotional_patterns: 0.6,
      decision_making: 0.65,
      motivation: 0.68,
      interpersonal_tendencies: 0.42,
      adaptability: 0.56,
      self_perception: 0.84,
    },
    questionOverrides: {
      q14: '5', // strong core values independent of outside pressure
      q31: '5', // hours learning purely out of curiosity
      q08: 'c', // choose visible win / recognition keeps motivated
      q22: 'c', // invite external accountability on plateau
    },
  },
  {
    id: 'syn_10',
    code: 'P10',
    name: 'Strong Planning With Situational Spontaneity',
    description: 'Maps consequences and plans fallbacks, yet leaps on gut instinct in uncertain moments.',
    seed: 110,
    dimensionTargets: {
      cognitive_style: 0.66,
      social_orientation: 0.52,
      emotional_patterns: 0.64,
      decision_making: 0.7,
      motivation: 0.72,
      interpersonal_tendencies: 0.6,
      adaptability: 0.8,
      self_perception: 0.68,
    },
    questionOverrides: {
      q04: '5', // map consequences before acting
      q25: '5', // build backup plans almost always
      q23: '5', // act promptly on gut when opportunity feels right
      q13: 'b', // trust instinct and commit under missing info
      q33: 'b', // jump toward uncertain high-learning path
    },
  },
  {
    id: 'syn_11',
    code: 'P11',
    name: 'High Conceptual Curiosity + Predictable Routines',
    description: 'Explores abstract ideas deeply while relying on steady daily logistics.',
    seed: 111,
    dimensionTargets: {
      cognitive_style: 0.9,
      social_orientation: 0.35,
      emotional_patterns: 0.66,
      decision_making: 0.74,
      motivation: 0.68,
      interpersonal_tendencies: 0.54,
      adaptability: 0.16,
      self_perception: 0.72,
    },
  },
  {
    id: 'syn_12',
    code: 'P12',
    name: 'Socially Confident Yet Privately Reflective',
    description: 'Energized in group spaces while protecting deep solitary processing.',
    seed: 112,
    dimensionTargets: {
      cognitive_style: 0.74,
      social_orientation: 0.62,
      emotional_patterns: 0.7,
      decision_making: 0.58,
      motivation: 0.64,
      interpersonal_tendencies: 0.76,
      adaptability: 0.66,
      self_perception: 0.82,
    },
    questionOverrides: {
      q02: '5', // lively evening energizes
      q10: 'a', // introduce smoothly in pre-formed spaces
      q19: '5', // consistently prioritizes solitude to restore clarity
      q37: '5', // prefers solitary internal processing over thinking aloud
    },
  },
  {
    id: 'syn_13',
    code: 'P13',
    name: 'Emotionally Expressive + Systematic Decisions',
    description: 'Feels setbacks deeply and viscerally while relying on structured logic in choices.',
    seed: 113,
    dimensionTargets: {
      cognitive_style: 0.62,
      social_orientation: 0.56,
      emotional_patterns: 0.2,
      decision_making: 0.88,
      motivation: 0.66,
      interpersonal_tendencies: 0.52,
      adaptability: 0.42,
      self_perception: 0.54,
    },
  },
  {
    id: 'syn_14',
    code: 'P14',
    name: 'Highly Collaborative + Independently Motivated',
    description: 'Cooperative, warm team builder fueled internally by personal mastery rather than status.',
    seed: 114,
    dimensionTargets: {
      cognitive_style: 0.64,
      social_orientation: 0.74,
      emotional_patterns: 0.72,
      decision_making: 0.52,
      motivation: 0.88,
      interpersonal_tendencies: 0.9,
      adaptability: 0.68,
      self_perception: 0.76,
    },
  },
  {
    id: 'syn_15',
    code: 'P15',
    name: 'Adaptable Externally + Resistant to Personal Change',
    description: 'Navigates unfamiliar rooms smoothly yet clings tightly to old personal habits.',
    seed: 115,
    dimensionTargets: {
      cognitive_style: 0.44,
      social_orientation: 0.72,
      emotional_patterns: 0.58,
      decision_making: 0.54,
      motivation: 0.48,
      interpersonal_tendencies: 0.66,
      adaptability: 0.68,
      self_perception: 0.34,
    },
    questionOverrides: {
      q34: '5', // stepping into unfamiliar places feels stimulating
      q43: 'a', // adapt communication style in new community
      q21: '5', // sees little reason to experiment with untested personal approaches
      q30: '1', // keeps refining original approach after setbacks
    },
  },
  {
    id: 'syn_16',
    code: 'P16',
    name: 'Strong Self-Awareness + Uncertain Future Identity',
    description: 'Reflects closely on inner triggers while navigating fluid identity shifts under feedback.',
    seed: 116,
    dimensionTargets: {
      cognitive_style: 0.76,
      social_orientation: 0.44,
      emotional_patterns: 0.74,
      decision_making: 0.5,
      motivation: 0.52,
      interpersonal_tendencies: 0.62,
      adaptability: 0.64,
      self_perception: 0.44,
    },
    questionOverrides: {
      q39: '5', // steady habit of honest metacognitive self-observation
      q42: '5', // puts accurate words to tangled feelings
      q28: '5', // second-guesses when challenged
      q44: '5', // persona shifts across social circles
    },
  },
  {
    id: 'syn_17',
    code: 'P17',
    name: 'Practical Thinker + Curiosity About Abstract Ideas',
    description: 'Prefers step-by-step execution on deliverables while connecting cross-domain concepts privately.',
    seed: 117,
    dimensionTargets: {
      cognitive_style: 0.56,
      social_orientation: 0.4,
      emotional_patterns: 0.64,
      decision_making: 0.76,
      motivation: 0.7,
      interpersonal_tendencies: 0.58,
      adaptability: 0.48,
      self_perception: 0.7,
    },
    questionOverrides: {
      q16: '5', // frequently connects ideas across unrelated domains
      q31: '5', // invests hours purely out of curiosity
      q49: '5', // prefers concrete step-by-step instructions
      q29: 'c', // grounds open-ended tasks in reliable examples
    },
  },
  {
    id: 'syn_18',
    code: 'P18',
    name: 'Highly Motivated + Inconsistent Execution',
    description: 'Ambitious curiosity and big goals paired with wide gaps between intentions and weekly follow-through.',
    seed: 118,
    dimensionTargets: {
      cognitive_style: 0.8,
      social_orientation: 0.64,
      emotional_patterns: 0.42,
      decision_making: 0.34,
      motivation: 0.78,
      interpersonal_tendencies: 0.58,
      adaptability: 0.76,
      self_perception: 0.22,
    },
    questionOverrides: {
      q06: '5', // actions differ from intentions almost always
      q48: 'c', // frustrated and drops habit by Friday
      q12: '4', // drive drops once work becomes repetitive
      q31: '5', // strong intrinsic curiosity
    },
  },
  {
    id: 'syn_19',
    code: 'P19',
    name: 'Reserved With Strangers + Expressive With Trusted Allies',
    description: 'Cautious in unfamiliar rooms while deeply warm, candid, and empathetic in trusted circles.',
    seed: 119,
    dimensionTargets: {
      cognitive_style: 0.66,
      social_orientation: 0.26,
      emotional_patterns: 0.78,
      decision_making: 0.6,
      motivation: 0.64,
      interpersonal_tendencies: 0.82,
      adaptability: 0.42,
      self_perception: 0.74,
    },
    questionOverrides: {
      q10: 'c', // observes unfamiliar room quietly first
      q27: 'c', // prefers quiet coffee with close friends over party with strangers
      q11: '5', // listens deeply to understand perspectives
      q36: '5', // candid, respectful dialogue with close people
    },
    otherPerspectiveTargets: {
      social_orientation: 0.2,
      interpersonal_tendencies: 0.88,
      emotional_patterns: 0.84,
    },
  },
  {
    id: 'syn_20',
    code: 'P20',
    name: 'Stereotype-Defying Mix (Intuitive Strategist / Stoic Connector)',
    description: 'High social energy + intense conceptual curiosity + low conventional planning + firm boundaries.',
    seed: 120,
    dimensionTargets: {
      cognitive_style: 0.88,
      social_orientation: 0.84,
      emotional_patterns: 0.78,
      decision_making: 0.22,
      motivation: 0.74,
      interpersonal_tendencies: 0.32,
      adaptability: 0.9,
      self_perception: 0.78,
    },
  },
]

export function runSyntheticProfile(spec: SyntheticProfileSpec): SyntheticProfileResult {
  const rng = createSeededRng(spec.seed)
  const answers: Record<string, string> = {}

  for (const question of ASSESSMENT_QUESTIONS) {
    answers[question.id] = selectAnswerForQuestion(question, spec, rng)
  }

  const otherPerspectiveAnswers = selectOtherPerspectiveAnswers(spec, rng)
  const scoring = calculateAssessmentScores(answers)
  const report = generatePersonalizedReport(scoring, answers)
  const otherPerspectiveSummary = calculateOtherPerspectiveSummary(
    otherPerspectiveAnswers,
    answers,
    scoring,
  )

  const structure = analyzeProfileStructure(scoring)
  const primaryDimension = structure.ranked[0].dimensionId
  const secondaryDimension = structure.ranked[1].dimensionId
  const lowestDimension = structure.lowestAnchor.dimensionId

  const supportingQuestionSet = new Set<number>()
  for (const dim of DIMENSION_IDS) {
    for (const ref of scoring.dimensions[dim].supportingEvidence) {
      supportingQuestionSet.add(ref.order)
    }
  }
  const supportingQuestionIds = [...supportingQuestionSet]
    .sort((a, b) => a - b)
    .map((n) => `q${String(n).padStart(2, '0')}`)

  return {
    isSynthetic: true,
    spec,
    answers,
    otherPerspectiveAnswers,
    scoring,
    report,
    otherPerspectiveSummary,
    primaryDimension,
    secondaryDimension,
    lowestDimension,
    supportingQuestionIds,
  }
}

export function runAllSyntheticProfiles(): SyntheticProfileResult[] {
  return SYNTHETIC_PROFILE_SPECS.map((spec) => runSyntheticProfile(spec))
}

export function describeProfileDimensions(scoring: AssessmentScoringResult): string {
  return DIMENSION_IDS.map(
    (id) => `${DIMENSIONS_MAP[id].shortName}:${scoring.dimensions[id].score}`,
  ).join(' | ')
}
