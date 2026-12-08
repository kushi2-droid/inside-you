import type { DimensionDefinition, DimensionId } from '../types/assessment.ts'

export const DIMENSIONS: DimensionDefinition[] = [
  {
    id: 'cognitive_style',
    name: 'Cognitive Style',
    shortName: 'Cognitive',
    axisTitle: 'Exploratory & Analytical Depth',
    lowPoleLabel: 'Concrete & Practical',
    highPoleLabel: 'Investigative & Conceptual',
    summary:
      'Explores how you process new information, question assumptions, connect ideas, and balance structured routines with open-ended curiosity.',
    explores: [
      'Analytical thinking',
      'Curiosity',
      'Imagination',
      'Information processing',
      'Structured vs. exploratory thinking',
    ],
    researchContext:
      'Custom product dimension. Conceptually informed by facets of Openness to Experience (intellectual curiosity and abstract exploration) alongside preferences for structured versus open-ended problem framing.',
    accentHex: '#C7AD83',
  },
  {
    id: 'social_orientation',
    name: 'Social Orientation',
    shortName: 'Social',
    axisTitle: 'Collaborative & Group Energy',
    lowPoleLabel: 'Solitude & Selective Depth',
    highPoleLabel: 'Expansive & Group-Energized',
    summary:
      'Looks at where you draw energy in social settings, how you navigate group dynamics versus solo focus, and your comfort initiating connection.',
    explores: [
      'Social preferences',
      'Communication energy',
      'Comfort in group situations',
      'Independent activities',
      'Social engagement',
    ],
    researchContext:
      'Custom product dimension. Connects broadly to Extraversion and social-energy preferences in Big Five literature, framed around situational recharge rather than rigid introversion/extraversion labels.',
    accentHex: '#8B9A84',
  },
  {
    id: 'emotional_patterns',
    name: 'Emotional Patterns',
    shortName: 'Emotional',
    axisTitle: 'Emotional Awareness & Regulation',
    lowPoleLabel: 'Visceral & Immediate',
    highPoleLabel: 'Reflective & Regulated',
    summary:
      'Examines how quickly you recognize internal feelings, steady yourself after setbacks or disappointment, and tune into others’ emotional states.',
    explores: [
      'Emotional awareness',
      'Recognising feelings',
      'Emotional regulation',
      'Responses to disappointment',
      'Empathy',
    ],
    researchContext:
      'Custom product dimension. Touches themes studied under Emotional Stability (reverse-keyed Neuroticism facets) and affective empathy, adapted specifically for non-clinical self-reflection.',
    accentHex: '#B69D7E',
  },
  {
    id: 'decision_making',
    name: 'Decision-Making',
    shortName: 'Decision',
    axisTitle: 'Deliberate & Consequence-Focused Judgment',
    lowPoleLabel: 'Intuitive & Rapid Action',
    highPoleLabel: 'Systematic & Planned',
    summary:
      'Traces how you weigh logic against instinct, handle missing information, prepare for downstream consequences, and approach uncertainty.',
    explores: [
      'Logical reasoning',
      'Instinct vs. analysis',
      'Risk tolerance',
      'Planning ahead',
      'Handling uncertainty',
      'Considering consequences',
    ],
    researchContext:
      'Custom product dimension. Relates conceptually to deliberation and orderliness facets of Conscientiousness alongside uncertainty tolerance.',
    accentHex: '#7A8E89',
  },
  {
    id: 'motivation',
    name: 'Motivation',
    shortName: 'Motivation',
    axisTitle: 'Sustained Drive & Mastery Orientation',
    lowPoleLabel: 'Present-Paced & Autonomous',
    highPoleLabel: 'Persistent & Growth-Driven',
    summary:
      'Explores what keeps you moving after novelty fades—balancing intrinsic curiosity, long-term milestones, recognition, and sustained persistence.',
    explores: [
      'Intrinsic curiosity',
      'Personal achievement',
      'Continuous learning',
      'Persistence',
      'Recognition vs. mastery',
      'Long-term goals',
    ],
    researchContext:
      'Custom product dimension. Draws conceptually on achievement-striving and perseverance aspects of Conscientiousness paired with intrinsic learning drive.',
    accentHex: '#D1B37D',
  },
  {
    id: 'interpersonal_tendencies',
    name: 'Interpersonal Tendencies',
    shortName: 'Interpersonal',
    axisTitle: 'Cooperative Trust & Perspective-Taking',
    lowPoleLabel: 'Self-Reliant & Guarded',
    highPoleLabel: 'Collaborative & Perspective-Taking',
    summary:
      'Examines how you extend trust, navigate disagreements, communicate boundaries, and balance cooperation with direct honesty.',
    explores: [
      'Trust calibration',
      'Cooperation',
      'Constructive communication',
      'Conflict resolution',
      'Personal boundaries',
      'Perspective-taking',
    ],
    researchContext:
      'Custom product dimension. Informed conceptually by Agreeableness facets (trust, altruism, compliance vs. directness) combined with healthy boundary articulation.',
    accentHex: '#7C9379',
  },
  {
    id: 'adaptability',
    name: 'Adaptability',
    shortName: 'Adaptability',
    axisTitle: 'Cognitive & Behavioral Flexibility',
    lowPoleLabel: 'Routine & Predictability',
    highPoleLabel: 'Fluid & Change-Ready',
    summary:
      'Focuses on how you react when plans collapse, enter unfamiliar environments, adjust problem-solving tactics, and integrate lessons from setbacks.',
    explores: [
      'Handling change',
      'Mental flexibility',
      'Adaptive problem-solving',
      'Unfamiliar environments',
      'Learning from setbacks',
    ],
    researchContext:
      'Custom product dimension. Bridges behavioral flexibility from Openness to Experience with situational stress resilience.',
    accentHex: '#9C8E7A',
  },
  {
    id: 'self_perception',
    name: 'Self-Perception',
    shortName: 'Self-View',
    axisTitle: 'Self-Awareness & Intention–Action Alignment',
    lowPoleLabel: 'Fluid & Context-Shifting',
    highPoleLabel: 'Grounded & Aligned',
    summary:
      'Reflects how clearly you observe your own habits, trust your inner compass, recognize identity shifts, and follow through on what you intend.',
    explores: [
      'Self-awareness',
      'Personal identity',
      'Confidence in own decisions',
      'Self-reflection',
      'Intentions vs. actions',
    ],
    researchContext:
      'Custom product dimension. Rooted in everyday metacognitive reflection, self-efficacy, and observed consistency between stated intentions and daily behavior.',
    accentHex: '#A98A7A',
  },
]

export const DIMENSIONS_MAP: Record<DimensionId, DimensionDefinition> = DIMENSIONS.reduce(
  (acc, dim) => {
    acc[dim.id] = dim
    return acc
  },
  {} as Record<DimensionId, DimensionDefinition>,
)
