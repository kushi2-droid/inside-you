export const DIMENSION_IDS = [
  'cognitive_style',
  'social_orientation',
  'emotional_patterns',
  'decision_making',
  'motivation',
  'interpersonal_tendencies',
  'adaptability',
  'self_perception',
] as const

export type DimensionId = (typeof DIMENSION_IDS)[number]

export type QuestionFormat = 'agreement' | 'situational' | 'reflection'

export interface QuestionChoice {
  id: string
  label: string
  detail?: string
  scaleValue?: 0 | 1 | 2 | 3 | 4
  dimensionScores?: Partial<Record<DimensionId, 0 | 1 | 2 | 3 | 4>>
  patternCue: string
}

export interface AssessmentQuestion {
  id: string
  order: number
  text: string
  context?: string
  format: QuestionFormat
  primaryDimension: DimensionId
  dimensions: DimensionId[]
  scoringWeights: Partial<Record<DimensionId, number>>
  reverseDimensions?: DimensionId[]
  reverseScored?: boolean
  choices: QuestionChoice[]
}

export interface DimensionDefinition {
  id: DimensionId
  name: string
  shortName: string
  axisTitle: string
  lowPoleLabel: string
  highPoleLabel: string
  summary: string
  explores: string[]
  researchContext: string
  accentHex: string
}

export interface ConsistencyPair {
  id: string
  dimension: DimensionId
  questionA: string
  questionB: string
  topicLabel: string
  tensionDescription: string
}

export type ScoreBand = 'lower' | 'moderate' | 'higher'

export interface EvidenceRef {
  questionId: string
  order: number
  dimensionId: DimensionId
  summaryCue: string
}

export interface DimensionScore {
  dimensionId: DimensionId
  score: number
  band: ScoreBand
  obtainedWeighted: number
  maxWeighted: number
  answeredQuestions: number
  totalQuestions: number
  coverageRatio: number
  supportingCues: string[]
  supportingEvidence: EvidenceRef[]
}

export interface CompletenessMetrics {
  answeredCount: number
  totalQuestions: number
  percentage: number
  missingQuestionIds: string[]
  missingQuestionOrders: number[]
  meetsMinimumRequirement: boolean
  isFullyComplete: boolean
  perDimensionCoverage: Record<DimensionId, { answered: number; total: number; ratio: number }>
}

export type ConsistencyLevel = 'steady' | 'context-responsive' | 'nuanced'

export interface ConsistencyTension {
  pairId: string
  dimension: DimensionId
  topicLabel: string
  description: string
  spread: number
  questionOrders: [number, number]
}

export interface ConsistencyMetrics {
  score: number
  level: ConsistencyLevel
  label: string
  explanation: string
  pairsEvaluated: number
  notableTensions: ConsistencyTension[]
}

export type InterpretiveBasisLevel = 'strong' | 'moderate' | 'tentative'

export interface MeasurementConfidenceMetrics {
  level: InterpretiveBasisLevel
  label: string
  differentiationScore: number
  explanation: string
}

export interface AssessmentScoringResult {
  status: 'insufficient' | 'partial' | 'complete'
  canGenerateReport: boolean
  dimensions: Record<DimensionId, DimensionScore>
  orderedDimensions: DimensionScore[]
  completeness: CompletenessMetrics
  consistency: ConsistencyMetrics
  measurementConfidence: MeasurementConfidenceMetrics
  computedAt: string
}

export interface ParadoxInsight {
  id: string
  title: string
  axesLabel: string
  explanation: string
  coexistenceNote: string
  dimensions: DimensionId[]
  evidence: EvidenceRef[]
}

export interface SelfVsBehaviourItem {
  dimensionId: DimensionId
  dimensionName: string
  selfDescriptionScore: number
  situationalScore: number
  gap: number
  relation: 'aligned' | 'self-higher' | 'situational-higher'
  explanation: string
  selfEvidence: EvidenceRef[]
  situationalEvidence: EvidenceRef[]
}

export interface HiddenPatternInsight {
  id: string
  title: string
  ruleExpression: string
  insight: string
  dimensions: DimensionId[]
  evidence: EvidenceRef[]
}

export interface UncomfortableTruthItem {
  id: string
  title: string
  observation: string
  reframe: string
  dimensions: DimensionId[]
  evidence: EvidenceRef[]
}

export interface ReflectionRoomPrompt {
  id: string
  topic: string
  question: string
  basisNote: string
  dimensions: DimensionId[]
  evidence: EvidenceRef[]
}

export interface IdentityCardData {
  profileTitle: string
  shortDescription: string
  topThreeDimensions: Array<{
    dimensionId: DimensionId
    name: string
    score: number
    poleLabel: string
  }>
  interestingTendency: string
  assessmentDate: string
}

export interface PersonalizedProfileReport {
  archetypeTitle: string
  archetypeSubtitle: string
  overallSummary: string
  dominantTendencies: string[]
  dimensionNarratives: Record<
    DimensionId,
    {
      headline: string
      interpretation: string
      supportingPatterns: string[]
      evidence: EvidenceRef[]
    }
  >
  strengths: Array<{ title: string; detail: string; evidence: EvidenceRef[] }>
  blindSpots: Array<{ title: string; detail: string; evidence: EvidenceRef[] }>
  contradictions: Array<{ title: string; detail: string; evidence: EvidenceRef[] }>
  paradoxes: ParadoxInsight[]
  selfVsBehaviour: SelfVsBehaviourItem[]
  hiddenPatterns: HiddenPatternInsight[]
  uncomfortableTruths: UncomfortableTruthItem[]
  reflectionRoomPrompts: ReflectionRoomPrompt[]
  identityCard: IdentityCardData
  developmentSuggestions: Array<{ title: string; action: string; reflectionPrompt: string }>
  limitationsSummary: string
  disclaimer: string
}

export interface SavedAssessmentState {
  version: number
  answers: Record<string, string>
  currentIndex: number
  startedAt: string
  updatedAt: string
  completedAt?: string
}

export interface SavedReportSnapshot {
  id: string
  createdAt: string
  archetypeTitle: string
  scores: Record<DimensionId, number>
  consistencyScore: number
  completenessPercentage: number
  answersCount: number
}

export const MODULE_LIMIT_OPTIONS = [5, 10, 15, 20] as const
export type ModuleLimit = (typeof MODULE_LIMIT_OPTIONS)[number]

export interface OtherPerspectiveChoice {
  id: string
  label: string
  dimensionScores: Partial<Record<DimensionId, 0 | 1 | 2 | 3 | 4>>
  perceivedCue: string
}

export interface OtherPerspectiveQuestion {
  id: string
  order: number
  context: string
  text: string
  dimensions: DimensionId[]
  choices: OtherPerspectiveChoice[]
}

export interface OtherPerspectiveTriangulationRow {
  dimensionId: DimensionId
  dimensionName: string
  selfDescriptionScore: number
  perceivedByOthersScore: number
  situationalBehaviourScore: number
  summary: string
}

export interface OtherPerspectiveSummary {
  isComplete: boolean
  answeredCount: number
  totalQuestions: number
  perceivedScores: Record<DimensionId, number>
  coveredDimensions: Record<DimensionId, boolean>
  triangulationRows: OtherPerspectiveTriangulationRow[]
  headlineObservation: string
  blindSideObservations: string[]
}

export interface DecisionDilemmaChoice {
  id: string
  label: string
  reflectedTendencies: Array<{
    dimensionId: DimensionId
    direction: string
    strength: 'primary' | 'secondary'
  }>
  tradeOffExplanation: string
  followUpQuestion: string
}

export interface DecisionDilemma {
  id: string
  title: string
  category: string
  scenario: string
  choices: DecisionDilemmaChoice[]
}
