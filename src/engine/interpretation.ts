import { DIMENSIONS_MAP } from '../data/dimensions.ts'
import { ASSESSMENT_QUESTIONS } from '../data/questions.ts'
import {
  analyzeProfileStructure,
  formatCoDominantNames,
} from './archetypeSelection.ts'
import {
  DIMENSION_IDS,
  type AssessmentQuestion,
  type AssessmentScoringResult,
  type DimensionId,
  type DimensionScore,
  type EvidenceRef,
  type PersonalizedProfileReport,
  type ScoreBand,
} from '../types/assessment.ts'
import {
  analyzeSelfVsBehaviour,
  buildIdentityCard,
  buildReflectionRoomPrompts,
  buildUncomfortableTruths,
  detectHiddenPatterns,
  detectPersonalityParadoxes,
} from './deepInsights.ts'

interface ArchetypeEntry {
  title: string
  subtitle: string
}

const ARCHETYPE_MATRIX: Record<DimensionId, Partial<Record<DimensionId, ArchetypeEntry>>> = {
  cognitive_style: {
    social_orientation: {
      title: 'The Dialogic Explorer',
      subtitle: 'Connects restless curiosity with collaborative exchange and shared discovery.',
    },
    emotional_patterns: {
      title: 'The Attuned Thinker',
      subtitle: 'Pairs analytical pattern-seeking with nuanced sensitivity to human feeling.',
    },
    decision_making: {
      title: 'The Curious Strategist',
      subtitle: 'Unites imaginative questioning with deliberate, consequence-aware planning.',
    },
    motivation: {
      title: 'The Deep Inquiry Builder',
      subtitle: 'Channels persistent intrinsic curiosity into sustained long-term mastery.',
    },
    interpersonal_tendencies: {
      title: 'The Perceptive Bridge',
      subtitle: 'Applies open-minded inquiry to understanding varied people and perspectives.',
    },
    adaptability: {
      title: 'The Inventive Navigator',
      subtitle: 'Thrives on connecting fresh ideas and adapting nimbly when situations shift.',
    },
    self_perception: {
      title: 'The Reflective Philosopher',
      subtitle: 'Combines conceptual depth with steady self-observation and internal clarity.',
    },
  },
  social_orientation: {
    cognitive_style: {
      title: 'The Curious Catalyst',
      subtitle: 'Generates momentum by exploring bold questions aloud alongside other people.',
    },
    emotional_patterns: {
      title: 'The Warm Anchor',
      subtitle: 'Brings composed emotional awareness into lively, welcoming group spaces.',
    },
    decision_making: {
      title: 'The Collaborative Organizer',
      subtitle: 'Turns shared conversation into clear priorities and coordinated action.',
    },
    motivation: {
      title: 'The Energized Mover',
      subtitle: 'Matches outward social momentum with durable drive toward ambitious goals.',
    },
    interpersonal_tendencies: {
      title: 'The Open Connector',
      subtitle: 'Creates genuine trust across groups through warmth and perspective-taking.',
    },
    adaptability: {
      title: 'The Dynamic Facilitator',
      subtitle: 'Moves fluidly across social circles and shifting group situations.',
    },
    self_perception: {
      title: 'The Grounded Conversationalist',
      subtitle: 'Engages openly with others while staying anchored to personal values.',
    },
  },
  emotional_patterns: {
    cognitive_style: {
      title: 'The Insightful Observer',
      subtitle: 'Reads unspoken emotional currents with thoughtful, quiet precision.',
    },
    social_orientation: {
      title: 'The Empathic Host',
      subtitle: 'Uses deep emotional attunement to help groups feel heard and steady.',
    },
    decision_making: {
      title: 'The Composed Realist',
      subtitle: 'Balances clear emotional steadiness with careful, grounded judgment.',
    },
    motivation: {
      title: 'The Resilient Steadfast',
      subtitle: 'Recovers thoughtfully from setbacks while keeping long-range aims intact.',
    },
    interpersonal_tendencies: {
      title: 'The Attuned Mediator',
      subtitle: 'Navigates tension gently through emotional regulation and genuine empathy.',
    },
    adaptability: {
      title: 'The Calm Pivot',
      subtitle: 'Meets sudden uncertainty with emotional composure and flexible pacing.',
    },
    self_perception: {
      title: 'The Self-Possessed Observer',
      subtitle: 'Pairs lucid emotional awareness with honest inner accountability.',
    },
  },
  decision_making: {
    cognitive_style: {
      title: 'The Systems Architect',
      subtitle: 'Evaluates complex possibilities rigorously before committing to a path.',
    },
    social_orientation: {
      title: 'The Strategic Coordinator',
      subtitle: 'Brings calm structure and collective clarity to collaborative efforts.',
    },
    emotional_patterns: {
      title: 'The Deliberate Anchor',
      subtitle: 'Grounds high-stakes choices in both emotional steadiness and logic.',
    },
    motivation: {
      title: 'The Steadfast Planner',
      subtitle: 'Pairs patient forward planning with disciplined follow-through over time.',
    },
    interpersonal_tendencies: {
      title: 'The Fair Arbiter',
      subtitle: 'Weighs consequences carefully while honoring the people affected.',
    },
    adaptability: {
      title: 'The Agile Tactician',
      subtitle: 'Prepares structured plans while staying ready to revise them under new facts.',
    },
    self_perception: {
      title: 'The Principled Decider',
      subtitle: 'Aligns thoughtful judgment closely with clearly examined personal values.',
    },
  },
  motivation: {
    cognitive_style: {
      title: 'The Mastery Seeker',
      subtitle: 'Pursues demanding questions persistently out of pure desire to understand.',
    },
    social_orientation: {
      title: 'The Momentum Builder',
      subtitle: 'Sustains long-term drive while rallying shared energy around meaningful work.',
    },
    emotional_patterns: {
      title: 'The Steady Perseverer',
      subtitle: 'Absorbs plateaus calmly and returns steadily to what matters most.',
    },
    decision_making: {
      title: 'The Disciplined Finisher',
      subtitle: 'Turns deliberate planning into consistent execution past early novelty.',
    },
    interpersonal_tendencies: {
      title: 'The Dedicated Ally',
      subtitle: 'Brings reliability, cooperative persistence, and steady follow-through to teams.',
    },
    adaptability: {
      title: 'The Resilient Pioneer',
      subtitle: 'Holds firm to long-term intent while flexibly updating tactics after setbacks.',
    },
    self_perception: {
      title: 'The Self-Directed Craftsman',
      subtitle: 'Drives steady internal growth anchored by clear personal standards.',
    },
  },
  interpersonal_tendencies: {
    cognitive_style: {
      title: 'The Thoughtful Interpreter',
      subtitle: 'Listens across differences to translate complex ideas into shared ground.',
    },
    social_orientation: {
      title: 'The Community Weaver',
      subtitle: 'Fosters inclusive cooperation and open dialogue across varied personalities.',
    },
    emotional_patterns: {
      title: 'The Steady Confidant',
      subtitle: 'Combines calm emotional presence with dependable, respectful boundaries.',
    },
    decision_making: {
      title: 'The Constructive Partner',
      subtitle: 'Balances candid boundary-setting and shared input with clear judgment.',
    },
    motivation: {
      title: 'The Dependable Steward',
      subtitle: 'Sustains trustworthy commitments across collaborative, long-term efforts.',
    },
    adaptability: {
      title: 'The Tactful Adapter',
      subtitle: 'Reads changing interpersonal climates smoothly without losing authenticity.',
    },
    self_perception: {
      title: 'The Candid Diplomat',
      subtitle: 'Pairs clear personal boundaries with genuine openness toward others.',
    },
  },
  adaptability: {
    cognitive_style: {
      title: 'The Fluid Synthesizer',
      subtitle: 'Turns unexpected change into creative recombination and fresh insight.',
    },
    social_orientation: {
      title: 'The Versatile Connector',
      subtitle: 'Adjusts naturally across diverse rooms, rhythms, and conversational styles.',
    },
    emotional_patterns: {
      title: 'The Steady Navigator',
      subtitle: 'Maintains emotional balance when familiar ground shifts abruptly.',
    },
    decision_making: {
      title: 'The Pragmatic Improviser',
      subtitle: 'Adapts swiftly in motion while keeping key consequences in view.',
    },
    motivation: {
      title: 'The Adaptive Challenger',
      subtitle: 'Pivots tactics willingly without abandoning long-term commitment.',
    },
    interpersonal_tendencies: {
      title: 'The Responsive Collaborator',
      subtitle: 'Flexes smoothly around others’ styles while keeping cooperation steady.',
    },
    self_perception: {
      title: 'The Centered Wanderer',
      subtitle: 'Explores unfamiliar terrain comfortably while staying rooted internally.',
    },
  },
  self_perception: {
    cognitive_style: {
      title: 'The Reflective Cartographer',
      subtitle: 'Maps inner habits and external patterns with quiet intellectual honesty.',
    },
    social_orientation: {
      title: 'The Centered Presence',
      subtitle: 'Participates actively with others without losing touch with inner priorities.',
    },
    emotional_patterns: {
      title: 'The Grounded Anchor',
      subtitle: 'Combines clear self-awareness with steady emotional poise.',
    },
    decision_making: {
      title: 'The Intentional Steward',
      subtitle: 'Translates considered values directly into consistent daily decisions.',
    },
    motivation: {
      title: 'The Quietly Driven',
      subtitle: 'Pursues personal growth steadily through honest self-calibration.',
    },
    interpersonal_tendencies: {
      title: 'The Authentic Partner',
      subtitle: 'Builds trust by speaking cleanly from clear self-knowledge.',
    },
    adaptability: {
      title: 'The Rooted Explorer',
      subtitle: 'Stays open to change without drifting away from core intentions.',
    },
  },
}

const LOWER_POLE_ARCHETYPES: Record<DimensionId, ArchetypeEntry> = {
  cognitive_style: {
    title: 'The Grounded Pragmatist',
    subtitle: 'Favors tangible utility, clear execution, and proven real-world methods.',
  },
  social_orientation: {
    title: 'The Selective Solitary',
    subtitle: 'Draws deepest clarity from quiet autonomy and intentional one-on-one focus.',
  },
  emotional_patterns: {
    title: 'The Visceral Realist',
    subtitle: 'Experiences reactions immediately and directly before unpacking them later.',
  },
  decision_making: {
    title: 'The Instinctive Mover',
    subtitle: 'Relies on swift situational intuition and momentum over prolonged planning.',
  },
  motivation: {
    title: 'The Present-Paced Individualist',
    subtitle: 'Prioritizes immediate relevance and personal pace over distant metrics.',
  },
  interpersonal_tendencies: {
    title: 'The Self-Reliant Autonomous',
    subtitle: 'Values personal independence, crisp boundaries, and direct self-sufficiency.',
  },
  adaptability: {
    title: 'The Steady Traditionalist',
    subtitle: 'Performs best with reliable structure, consistency, and clear expectations.',
  },
  self_perception: {
    title: 'The Fluid Improviser',
    subtitle: 'Adapts identity and direction flexibly as immediate contexts evolve.',
  },
}

export function generateArchetype(
  scoring: AssessmentScoringResult,
): { title: string; subtitle: string } {
  const analysis = analyzeProfileStructure(scoring)
  const highest = analysis.ranked[0]
  const second = analysis.ranked[1]

  if (analysis.structure === 'balanced-versatile') {
    return {
      title: 'The Versatile Integrator',
      subtitle:
        'Demonstrates broadly developed tendencies across reflection, connection, judgment, and adaptability.',
    }
  }
  if (analysis.structure === 'balanced-quiet') {
    return {
      title: 'The Quiet Realist',
      subtitle:
        'Leans consistently toward grounded practicality, autonomy, and unhurried pacing across areas.',
    }
  }
  if (analysis.structure === 'balanced-observer') {
    return {
      title: 'The Balanced Observer',
      subtitle:
        'Moves smoothly around the middle range across dimensions rather than leaning into sharp extremes.',
    }
  }

  if (analysis.structure === 'lower-pole') {
    return LOWER_POLE_ARCHETYPES[analysis.lowestAnchor.dimensionId]
  }

  const pairEntry = ARCHETYPE_MATRIX[highest.dimensionId]?.[second.dimensionId]
  if (!pairEntry) {
    return {
      title: 'The Pattern Explorer',
      subtitle: 'Combines distinct situational preferences across thought, feeling, and action.',
    }
  }

  if (
    highest.dimensionId !== 'social_orientation' &&
    second.dimensionId !== 'social_orientation' &&
    scoring.dimensions.social_orientation.band === 'lower'
  ) {
    return {
      title: pairEntry.title,
      subtitle: `${pairEntry.subtitle} Expresses these strengths primarily through focused solitude and selective connection.`,
    }
  }

  return pairEntry
}

function describeTendencyPhrase(dim: DimensionScore): string {
  const def = DIMENSIONS_MAP[dim.dimensionId]
  if (dim.band === 'higher') {
    return `${def.name} (${dim.score}/100) leans clearly toward ${def.highPoleLabel.toLowerCase()}`
  }
  if (dim.band === 'lower') {
    return `${def.name} (${dim.score}/100) leans clearly toward ${def.lowPoleLabel.toLowerCase()}`
  }
  return `${def.name} (${dim.score}/100) sits in a balanced middle range`
}

function buildOverallSummary(scoring: AssessmentScoringResult): string {
  const analysis = analyzeProfileStructure(scoring)
  const top1 = analysis.ranked[0]
  const top2 = analysis.ranked[1]
  const low1 = analysis.lowestAnchor
  const low2 = analysis.secondaryLowAnchor
  const social = scoring.dimensions.social_orientation
  const decision = scoring.dimensions.decision_making
  const emotion = scoring.dimensions.emotional_patterns
  const motivation = scoring.dimensions.motivation
  const adapt = scoring.dimensions.adaptability
  const interpersonal = scoring.dimensions.interpersonal_tendencies
  const selfView = scoring.dimensions.self_perception

  const top1Def = DIMENSIONS_MAP[top1.dimensionId]
  const top2Def = DIMENSIONS_MAP[top2.dimensionId]
  const low1Def = DIMENSIONS_MAP[low1.dimensionId]
  const low2Def = DIMENSIONS_MAP[low2.dimensionId]
  const rawMax = scoring.orderedDimensions[0].score
  const rawMin = scoring.orderedDimensions[scoring.orderedDimensions.length - 1].score

  let opening: string
  if (analysis.structure === 'balanced-versatile') {
    opening = `Your responses sit consistently strong across all eight dimensions (${rawMin}–${rawMax}/100) without leaving any single area neglected. Within this broad range, your clearest leads appear in ${top1Def.name.toLowerCase()} (${top1.score}/100) and ${top2Def.name.toLowerCase()} (${top2.score}/100).`
  } else if (analysis.structure === 'balanced-quiet') {
    opening = `Your responses form a grounded, unhurried profile (${rawMin}–${rawMax}/100) that favors autonomous practicality over dramatic highs. Your pace tilts especially toward ${low1Def.lowPoleLabel.toLowerCase()} in ${low1Def.name.toLowerCase()} (${low1.score}/100), complemented by steadiness in ${top1Def.name.toLowerCase()} (${top1.score}/100).`
  } else if (analysis.structure === 'balanced-observer') {
    opening = `Your responses gather around a flexible middle range (${rawMin}–${rawMax}/100) rather than locking into rigid extremes. Within that balanced envelope, your pattern leans subtly higher toward ${top1Def.name.toLowerCase()} (${top1.score}/100) and ${top2Def.name.toLowerCase()} (${top2.score}/100) alongside a calmer, more selective edge in ${low1Def.name.toLowerCase()} (${low1.score}/100).`
  } else if (analysis.structure === 'lower-pole') {
    const lowTieNote = analysis.isLowTwoNearTie
      ? `jointly anchored toward ${low1Def.lowPoleLabel.toLowerCase()} in ${low1Def.name.toLowerCase()} (${low1.score}/100) and ${low2Def.lowPoleLabel.toLowerCase()} in ${low2Def.name.toLowerCase()} (${low2.score}/100)`
      : `anchored clearest around ${low1Def.lowPoleLabel.toLowerCase()} in ${low1Def.name.toLowerCase()} (${low1.score}/100), reinforced by ${low2Def.lowPoleLabel.toLowerCase()} in ${low2Def.name.toLowerCase()} (${low2.score}/100)`
    opening = `Your responses reflect an autonomous, self-paced profile (${rawMin}–${rawMax}/100) centered intentionally on the quieter poles of the spectrum rather than loud external intensity. Across everyday choices, you appear ${lowTieNote}.`
  } else if (rawMin >= 70) {
    opening = `Your responses score consistently high across all eight dimensions (${rawMin}–${rawMax}/100), led by ${top1Def.name.toLowerCase()} (${top1.score}) and ${top2Def.name.toLowerCase()} (${top2.score}). Rather than relying on a single narrow habit, your profile reflects broad engagement across reflection, action, and connection.`
  } else if (analysis.coDominantTopIds.length >= 3) {
    const coNames = formatCoDominantNames(analysis.coDominantTopIds)
    opening = `Your responses are co-led in near-equal prominence by ${coNames} (clustering at ${top2.score}–${rawMax}/100), balanced against a quieter pole in ${low1Def.name.toLowerCase()} (${low1.score}/100). Rather than one isolated trait dominating, these leading tendencies operate together side by side.`
  } else if (analysis.isTopTwoNearTie) {
    opening = `Your responses are jointly anchored by ${top1Def.name.toLowerCase()} (${top1.score}/100) and ${top2Def.name.toLowerCase()} (${top2.score}/100), sitting in near-equal prominence alongside a quieter pole in ${low1Def.name.toLowerCase()} (${low1.score}/100). Together, ${top1Def.highPoleLabel.toLowerCase()} and ${top2Def.highPoleLabel.toLowerCase()} reinforce one another evenly.`
  } else {
    opening = `Your responses suggest a profile shaped most distinctly by ${top1Def.name.toLowerCase()} (${top1.score}/100) and ${top2Def.name.toLowerCase()} (${top2.score}/100), balanced against a quieter pole in ${low1Def.name.toLowerCase()} (${low1.score}/100). This pairing suggests drawing naturally on ${top1Def.highPoleLabel.toLowerCase()} alongside ${top2Def.highPoleLabel.toLowerCase()}.`
  }

  const clauses: string[] = []
  if (social.band === 'lower') {
    clauses.push(
      'Socially, you appear to restore clarity through quiet solitude or trusted one-on-one depth rather than large crowds.',
    )
  } else if (social.band === 'higher') {
    clauses.push(
      'Socially, lively dialogue and shared group momentum appear to spark energy and clearer thinking.',
    )
  }

  if (decision.band === 'higher' && emotion.band === 'higher') {
    clauses.push(
      'Under pressure, steady emotional regulation reinforces careful, consequence-aware judgment.',
    )
  } else if (decision.band === 'lower' && emotion.band === 'higher') {
    clauses.push(
      'In decision moments, you trust swift situational instinct while maintaining steady emotional poise afterward.',
    )
  } else if (decision.band === 'higher' && emotion.band === 'lower') {
    clauses.push(
      'You lean on structured reasoning when deciding, even while strong emotional reactions can linger intensely underneath setbacks.',
    )
  } else if (decision.band === 'lower' && emotion.band === 'lower') {
    clauses.push(
      'Dynamic moments elicit immediate emotional engagement paired with fast intuitive movement over lengthy deliberation.',
    )
  }

  if (motivation.band === 'higher' && adapt.band === 'higher') {
    clauses.push(
      'Long-term persistence works alongside high flexibility—helping you update tactics smoothly without dropping your central goal.',
    )
  } else if (motivation.band === 'higher' && adapt.band === 'lower') {
    clauses.push(
      'Your sustained persistence thrives especially inside steady routines and clearly defined milestones.',
    )
  } else if (interpersonal.band === 'higher' && selfView.band === 'lower') {
    clauses.push(
      'Relationally, generous attunement to others runs alongside more fluid personal confidence across changing rooms.',
    )
  } else if (interpersonal.band === 'lower' && selfView.band === 'higher') {
    clauses.push(
      'Grounded self-clarity pairs with self-reliant boundaries—favoring direct ownership over consensus.',
    )
  }

  if (clauses.length === 0) {
    clauses.push(
      `Between your upper lean in ${top1Def.name.toLowerCase()} and your steadier, quieter rhythm in ${low1Def.name.toLowerCase()}, everyday habits appear tuned toward practical calibration rather than one-sided extremes.`,
    )
  }

  return `${opening}\n\n${clauses.join(' ')}`
}

function buildDominantTendencies(scoring: AssessmentScoringResult): string[] {
  const analysis = analyzeProfileStructure(scoring)
  const items: string[] = []

  if (analysis.structure === 'lower-pole') {
    for (const dim of [...analysis.ranked].reverse().slice(0, 3)) {
      if (dim.score <= 48) {
        items.push(describeTendencyPhrase(dim))
      }
    }
  } else {
    for (const dim of analysis.ranked.slice(0, 2)) {
      if (dim.score >= 58) {
        items.push(describeTendencyPhrase(dim))
      }
    }

    const lowestCandidates = [...analysis.ranked].reverse().slice(0, 2)
    for (const dim of lowestCandidates) {
      if (dim.score <= 42) {
        items.push(describeTendencyPhrase(dim))
      }
    }
  }

  if (items.length < 3) {
    for (const dim of analysis.ranked) {
      const phrase = describeTendencyPhrase(dim)
      if (!items.includes(phrase)) {
        items.push(phrase)
      }
      if (items.length >= 3) break
    }
  }

  return items.slice(0, 4)
}

function buildDimensionNarrative(
  dimId: DimensionId,
  scoring: AssessmentScoringResult,
): {
  headline: string
  interpretation: string
  supportingPatterns: string[]
  evidence: EvidenceRef[]
} {
  const dim = scoring.dimensions[dimId]
  const band: ScoreBand = dim.band
  const s = scoring.dimensions

  const fallbackCue =
    band === 'higher'
      ? `Overall responses leaned steadily toward ${DIMENSIONS_MAP[dimId].highPoleLabel.toLowerCase()}.`
      : band === 'lower'
        ? `Overall responses leaned steadily toward ${DIMENSIONS_MAP[dimId].lowPoleLabel.toLowerCase()}.`
        : 'Responses blended both poles depending on situational context.'

  const supportingPatterns =
    dim.supportingCues.length > 0 ? dim.supportingCues : [fallbackCue]
  const evidence = dim.supportingEvidence

  switch (dimId) {
    case 'cognitive_style': {
      const headline =
        band === 'higher'
          ? 'Investigative & Pattern-Curious'
          : band === 'lower'
            ? 'Concrete & Pragmatically Grounded'
            : 'Balanced Between Concept & Practice'
      let base =
        band === 'higher'
          ? 'Your responses suggest you naturally look beneath surface routines, connect ideas across distinct contexts, and feel comfortable questioning how things work.'
          : band === 'lower'
            ? 'Your responses suggest a grounded preference for concrete clarity, proven methods, and tangible usefulness over abstract theorizing.'
            : 'Your answers indicate you shift between open conceptual exploration and practical step-by-step execution as a task requires.'
      if (band === 'higher' && s.decision_making.band === 'higher') {
        base +=
          ' Paired with deliberate decision-making, this curiosity often turns into thorough hypothesis testing before you commit.'
      } else if (band === 'higher' && s.social_orientation.band === 'lower') {
        base +=
          ' Because your social focus leans selective, much of this synthesis likely unfolds quietly in private reflection.'
      }
      return { headline, interpretation: base, supportingPatterns, evidence }
    }

    case 'social_orientation': {
      const headline =
        band === 'higher'
          ? 'Energized by Shared Momentum'
          : band === 'lower'
            ? 'Restored by Solitude & Selective Depth'
            : 'Situational Social Rhythm'
      let base =
        band === 'higher'
          ? 'Your answers suggest you tend to draw fresh energy from lively conversations, group brainstorming, and initiating contact in open spaces.'
          : band === 'lower'
            ? 'Your answers suggest you recharge best through quiet autonomy, focused solo work, and meaningful one-on-one exchanges rather than sustained crowds.'
            : 'Your responses suggest an adaptable social rhythm—enjoying lively interaction in doses while also protecting space to unwind alone.'
      if (band === 'lower' && s.interpersonal_tendencies.band === 'higher') {
        base +=
          ' Notably, valuing solitude does not reduce your warmth—you still invest deeply in cooperative, attentive relationships.'
      }
      return { headline, interpretation: base, supportingPatterns, evidence }
    }

    case 'emotional_patterns': {
      const headline =
        band === 'higher'
          ? 'Reflective Awareness & Composure'
          : band === 'lower'
            ? 'Direct & Immediate Emotional Processing'
            : 'Responsive Yet Grounded'
      let base =
        band === 'higher'
          ? 'Your responses suggest you tend to recognize shifting feelings early, put clear words to internal reactions, and regain balance relatively steadily after setbacks.'
          : band === 'lower'
            ? 'Your responses suggest emotions may register swiftly in the moment—or take extra time afterward to unpack—making intense disappointments harder to shake off quickly.'
            : 'Your answers suggest moderate emotional steadiness: you often read emotional cues well, though sharp surprises or fatigue can momentarily narrow that pause.'
      if (s.self_perception.band === 'higher' && band !== 'lower') {
        base +=
          ' Strong self-observation likely helps you separate a temporary mood from a long-term conclusion.'
      }
      return { headline, interpretation: base, supportingPatterns, evidence }
    }

    case 'decision_making': {
      const headline =
        band === 'higher'
          ? 'Deliberate & Consequence-Aware'
          : band === 'lower'
            ? 'Intuitive & Action-Oriented'
            : 'Blended Logic & Instinct'
      let base =
        band === 'higher'
          ? 'Your responses suggest you prefer weighing downstream consequences, preparing fallback steps, and checking counterarguments before locking in major choices.'
          : band === 'lower'
            ? 'Your responses suggest you tend to rely on fast situational intuition, moving promptly on what feels viable rather than waiting for exhaustive analysis.'
            : 'Your choices appear to balance analytical preparation for high-stakes decisions with pragmatic instinct when speed matters.'
      if (band === 'higher' && s.adaptability.band === 'higher') {
        base +=
          ' Combined with strong adaptability, your planning likely remains flexible rather than brittle when assumptions change.'
      }
      return { headline, interpretation: base, supportingPatterns, evidence }
    }

    case 'motivation': {
      const headline =
        band === 'higher'
          ? 'Persistent & Mastery-Driven'
          : band === 'lower'
            ? 'Present-Focused & Pace-Protective'
            : 'Selective Purpose-Based Drive'
      let base =
        band === 'higher'
          ? 'Your answers suggest sustained persistence past initial novelty—continuing to build skills out of intrinsic curiosity even when recognition or urgency is absent.'
          : band === 'lower'
            ? 'Your answers suggest your energy aligns more readily with immediate relevance, fresh sparks, or balanced personal pacing than rigid multi-month milestones.'
            : 'Your patterns show focused persistence when a goal holds clear personal meaning, balanced by stepping back when effort feels disconnected from value.'
      if (band === 'higher' && s.cognitive_style.band === 'higher') {
        base +=
          ' Intrinsic intellectual curiosity appears to act as a reliable engine when external structures fall away.'
      }
      return { headline, interpretation: base, supportingPatterns, evidence }
    }

    case 'interpersonal_tendencies': {
      const headline =
        band === 'higher'
          ? 'Collaborative & Perspective-Taking'
          : band === 'lower'
            ? 'Autonomous & Cautiously Guarded'
            : 'Calibrated Trust & Directness'
      let base =
        band === 'higher'
          ? 'Your responses suggest you approach disagreements with genuine curiosity about others’ reasoning while still expressing personal boundaries clearly and respectfully.'
          : band === 'lower'
            ? 'Your responses suggest a self-reliant interpersonal stance—preferring direct personal ownership, selective trust, and firm boundaries over prolonged consensus-building.'
            : 'Your answers reflect balanced cooperation: open to partnership and varied viewpoints while staying selective about where deeper trust is placed.'
      if (band === 'higher' && s.emotional_patterns.band === 'higher') {
        base +=
          ' Emotional steadiness likely supports your ability to stay constructive during delicate conversations.'
      }
      return { headline, interpretation: base, supportingPatterns, evidence }
    }

    case 'adaptability': {
      const headline =
        band === 'higher'
          ? 'Fluid & Change-Ready'
          : band === 'lower'
            ? 'Stability & Routine-Anchored'
            : 'Measured Adjustment'
      let base =
        band === 'higher'
          ? 'Your responses suggest you tend to absorb abrupt plan changes constructively, stay curious in unfamiliar rooms, and drop stuck methods fairly cleanly.'
          : band === 'lower'
            ? 'Your responses suggest you function at your sharpest when expectations, routines, and environments remain consistent rather than shifting without warning.'
            : 'Your patterns indicate steady adaptability: brief transitions may feel mildly frictional, yet you reorient steadily once priorities are clear.'
      if (band === 'lower' && s.decision_making.band === 'higher') {
        base +=
          ' Careful advance planning helps create the reliable foundation where you do your strongest work.'
      }
      return { headline, interpretation: base, supportingPatterns, evidence }
    }

    case 'self_perception': {
      const headline =
        band === 'higher'
          ? 'Grounded Self-Clarity'
          : band === 'lower'
            ? 'Evolving & Context-Sensitive Self-View'
            : 'Developing Self-Observation'
      let base =
        band === 'higher'
          ? 'Your answers suggest steady awareness of your own patterns, clear alignment between stated intentions and habits, and confidence that holds without rigidity.'
          : band === 'lower'
            ? 'Your answers suggest your sense of direction and confidence may shift noticeably depending on surrounding expectations, feedback, or fluctuating daily follow-through.'
            : 'Your responses reflect thoughtful self-awareness in familiar areas, alongside natural moments where external pressure or busy periods pull intentions off track.'
      return { headline, interpretation: base, supportingPatterns, evidence }
    }
  }
}

function mergeEvidence(...groups: EvidenceRef[][]): EvidenceRef[] {
  const seen = new Set<string>()
  const merged: EvidenceRef[] = []
  for (const list of groups) {
    for (const ref of list) {
      if (seen.has(ref.questionId)) continue
      seen.add(ref.questionId)
      merged.push(ref)
      if (merged.length >= 3) return merged
    }
  }
  return merged
}

function buildStrengths(
  scoring: AssessmentScoringResult,
): Array<{ title: string; detail: string; evidence: EvidenceRef[] }> {
  const analysis = analyzeProfileStructure(scoring)
  const s = scoring.dimensions
  const strengths: Array<{ title: string; detail: string; evidence: EvidenceRef[] }> = []
  const top1 = analysis.ranked[0]
  const top2 = analysis.ranked[1]
  const low1 = analysis.lowestAnchor

  if (low1.score >= 72) {
    strengths.push({
      title: 'Full-spectrum activation across all eight dimensions',
      detail:
        'Scoring elevated across thinking, emotion, collaboration, planning, drive, and self-observation gives you unusual range across contrasting environments.',
      evidence: mergeEvidence(top1.supportingEvidence, top2.supportingEvidence),
    })
  }

  if (s.cognitive_style.band === 'higher' && s.decision_making.band === 'higher') {
    strengths.push({
      title: 'Structured curiosity before commitment',
      detail:
        'You tend to explore broad possibilities without losing sight of practical trade-offs, helping you spot weak assumptions early.',
      evidence: mergeEvidence(s.cognitive_style.supportingEvidence, s.decision_making.supportingEvidence),
    })
  } else if (s.cognitive_style.band === 'higher') {
    strengths.push({
      title: 'Cross-domain pattern recognition',
      detail:
        'Questioning assumptions and linking distinct ideas may allow you to reframe stale problems freshly.',
      evidence: s.cognitive_style.supportingEvidence.slice(0, 3),
    })
  } else if (s.cognitive_style.band === 'lower') {
    strengths.push({
      title: 'Grounded, no-nonsense execution',
      detail:
        'Preferring tangible reality and proven methods keeps projects focused and protects teams from unnecessary over-complication.',
      evidence: s.cognitive_style.supportingEvidence.slice(0, 3),
    })
  }

  if (s.emotional_patterns.band === 'higher' && s.interpersonal_tendencies.band === 'higher') {
    strengths.push({
      title: 'Calm, constructive relational presence',
      detail:
        'Your combination of emotional regulation and perspective-taking can help de-escalate misunderstandings without sacrificing clear boundaries.',
      evidence: mergeEvidence(s.emotional_patterns.supportingEvidence, s.interpersonal_tendencies.supportingEvidence),
    })
  } else if (s.interpersonal_tendencies.band === 'lower') {
    strengths.push({
      title: 'Independent ownership under pressure',
      detail:
        'Your self-reliance allows you to carry responsibility decisively without needing constant reassurance or consensus.',
      evidence: s.interpersonal_tendencies.supportingEvidence.slice(0, 3),
    })
  }

  if (s.adaptability.band === 'higher' && s.motivation.band === 'higher') {
    strengths.push({
      title: 'Resilient forward momentum',
      detail:
        'When an obstacle breaks an initial plan, you appear able to adjust your route without abandoning your long-term aim.',
      evidence: mergeEvidence(s.adaptability.supportingEvidence, s.motivation.supportingEvidence),
    })
  } else if (s.adaptability.band === 'lower' && s.decision_making.band === 'higher') {
    strengths.push({
      title: 'Dependable planning and continuity',
      detail:
        'Valuing predictable structure alongside foresight makes you especially reliable at sustaining orderly systems.',
      evidence: mergeEvidence(s.adaptability.supportingEvidence, s.decision_making.supportingEvidence),
    })
  }

  if (s.social_orientation.band === 'lower' && s.self_perception.band === 'higher') {
    strengths.push({
      title: 'Independent inner compass',
      detail:
        'Drawing clarity from solitude alongside steady self-knowledge helps you stay anchored even amid noisy external opinions.',
      evidence: mergeEvidence(s.social_orientation.supportingEvidence, s.self_perception.supportingEvidence),
    })
  } else if (s.social_orientation.band === 'higher' && s.adaptability.band === 'higher') {
    strengths.push({
      title: 'Bridging unfamiliar rooms with ease',
      detail:
        'Your comfort initiating conversation in changing environments helps turn strangers into working collaborators quickly.',
      evidence: mergeEvidence(s.social_orientation.supportingEvidence, s.adaptability.supportingEvidence),
    })
  }

  if (s.decision_making.band === 'lower' && s.adaptability.band === 'higher') {
    strengths.push({
      title: 'Agile responsiveness in ambiguity',
      detail:
        'Trusting rapid intuition while staying flexible allows you to act decisively when complete certainty is unavailable.',
      evidence: mergeEvidence(s.decision_making.supportingEvidence, s.adaptability.supportingEvidence),
    })
  }

  // Constructive standalone strengths for lower-pole dimensions so autonomous/grounded profiles have full interpretive depth
  if (s.social_orientation.band === 'lower' && s.self_perception.band !== 'higher') {
    strengths.push({
      title: 'Undivided solo concentration & selective depth',
      detail:
        'Preferring quiet focus over constant group stimulation protects sustained deep work and intentional one-on-one conversations.',
      evidence: s.social_orientation.supportingEvidence.slice(0, 3),
    })
  }
  if (s.decision_making.band === 'lower' && s.adaptability.band !== 'higher') {
    strengths.push({
      title: 'Swift real-world decisiveness without over-analysis',
      detail:
        'Reading immediate cues decisively keeps momentum moving when exhaustive forecasting would stall action.',
      evidence: s.decision_making.supportingEvidence.slice(0, 3),
    })
  }
  if (s.adaptability.band === 'lower' && s.decision_making.band !== 'higher') {
    strengths.push({
      title: 'Steady continuity and reliable rhythm',
      detail:
        'Building dependable routines creates durable consistency and prevents churn on recurring responsibilities.',
      evidence: s.adaptability.supportingEvidence.slice(0, 3),
    })
  }
  if (s.motivation.band === 'lower') {
    strengths.push({
      title: 'Sustainable, present-focused pacing',
      detail:
        'Aligning effort with immediate relevance helps protect energy and resist hollow hustle toward arbitrary distant metrics.',
      evidence: s.motivation.supportingEvidence.slice(0, 3),
    })
  }
  if (s.emotional_patterns.band === 'lower') {
    strengths.push({
      title: 'Unfiltered emotional honesty and immediacy',
      detail:
        'Experiencing reactions cleanly in real time prevents flat detachment and surfaces quickly when a boundary matters.',
      evidence: s.emotional_patterns.supportingEvidence.slice(0, 3),
    })
  }
  if (s.self_perception.band === 'lower') {
    strengths.push({
      title: 'Adaptive openness without rigid self-labeling',
      detail:
        'Holding a fluid self-concept makes it easier to respond honestly to unfamiliar expectations without defensiveness.',
      evidence: s.self_perception.supportingEvidence.slice(0, 3),
    })
  }

  for (const dim of analysis.ranked) {
    if (strengths.length >= 4) break
    const def = DIMENSIONS_MAP[dim.dimensionId]
    if (dim.band === 'higher' && strengths.length < 3) {
      strengths.push({
        title: `Clear ${def.name.toLowerCase()} resource`,
        detail: `Your strong leaning toward ${def.highPoleLabel.toLowerCase()} gives you a dependable anchor when navigating ${def.explores.slice(0, 2).join(' and ').toLowerCase()}.`,
        evidence: dim.supportingEvidence.slice(0, 3),
      })
    }
  }

  // Distribution-tailored balanced strengths (guarantees 3 specific strengths even on compact/moderate profiles)
  if (strengths.length < 3) {
    const top1Def = DIMENSIONS_MAP[top1.dimensionId]
    const top2Def = DIMENSIONS_MAP[top2.dimensionId]
    const low1Def = DIMENSIONS_MAP[low1.dimensionId]
    const balancedCandidates = [
      {
        title: `Quietly led by ${top1Def.name.toLowerCase()} & ${top2Def.name.toLowerCase()}`,
        detail: `Without leaning into rigid extremes, your slight upper tilt toward ${top1Def.name.toLowerCase()} (${top1.score}) and ${top2Def.name.toLowerCase()} (${top2.score}) offers a steady center of gravity.`,
        evidence: mergeEvidence(top1.supportingEvidence, top2.supportingEvidence),
      },
      {
        title: 'Balanced situational calibration across extremes',
        detail: `Sitting mostly within the middle range helps you borrow practical realism or open exploration as the room requires—rather than getting locked into one habitual gear.`,
        evidence: top1.supportingEvidence.slice(0, 3),
      },
      {
        title: `Measured pacing anchored by ${low1Def.name.toLowerCase()}`,
        detail: `Holding a quieter footing in ${low1Def.name.toLowerCase()} (${low1.score}/100) acts as a natural counterweight against over-committing or rushing past what matters.`,
        evidence: low1.supportingEvidence.slice(0, 3),
      },
    ]
    for (const candidate of balancedCandidates) {
      if (strengths.length >= 3) break
      if (!strengths.some((existing) => existing.title === candidate.title)) {
        strengths.push(candidate)
      }
    }
  }

  return strengths.slice(0, 4)
}

function buildBlindSpots(
  scoring: AssessmentScoringResult,
): Array<{ title: string; detail: string; evidence: EvidenceRef[] }> {
  const s = scoring.dimensions
  const blindSpots: Array<{ title: string; detail: string; evidence: EvidenceRef[] }> = []
  const lowest = scoring.orderedDimensions[scoring.orderedDimensions.length - 1]

  if (lowest.score >= 72) {
    blindSpots.push({
      title: 'Sustaining peak energy across every life arena',
      detail:
        'When every dimension runs high simultaneously, saying yes to planning, empathy, curiosity, and social presence all at once can quietly stretch rest thin.',
      evidence: mergeEvidence(
        scoring.orderedDimensions[0].supportingEvidence,
        s.self_perception.supportingEvidence,
      ),
    })
  }

  if (s.cognitive_style.band === 'higher' && s.decision_making.band === 'higher') {
    blindSpots.push({
      title: 'Extended evaluation before action',
      detail:
        'When every angle looks interesting and consequences feel vital, you may occasionally over-refine plans where a quick small experiment would teach faster.',
      evidence: mergeEvidence(s.cognitive_style.supportingEvidence, s.decision_making.supportingEvidence),
    })
  }

  if (s.adaptability.band === 'higher' && s.motivation.band === 'higher') {
    blindSpots.push({
      title: 'Over-committing across parallel bold pursuits',
      detail:
        'High adaptability paired with strong drive makes it tempting to take on too many ambitious pivots at once—stretching recovery bandwidth thinly.',
      evidence: mergeEvidence(s.adaptability.supportingEvidence, s.motivation.supportingEvidence),
    })
  }

  if (s.interpersonal_tendencies.band === 'higher' && s.social_orientation.band === 'higher') {
    blindSpots.push({
      title: 'Over-investing in group harmony and consensus',
      detail:
        'High social energy combined with strong perspective-taking can occasionally lead you to absorb everyone else’s concerns before protecting your own focus.',
      evidence: mergeEvidence(s.interpersonal_tendencies.supportingEvidence, s.social_orientation.supportingEvidence),
    })
  }

  if (s.social_orientation.band === 'lower') {
    blindSpots.push({
      title: 'Under-sharing work in progress',
      detail:
        'Because working through problems quietly feels natural, allies may occasionally miss what you are navigating—or assume distance when you simply need quiet focus.',
      evidence: s.social_orientation.supportingEvidence.slice(0, 3),
    })
  } else if (s.social_orientation.band === 'higher' && s.self_perception.band === 'lower') {
    blindSpots.push({
      title: 'Absorbing the energy of the room',
      detail:
        'Staying tuned to group momentum can sometimes blur your quieter personal priorities until you step back alone.',
      evidence: mergeEvidence(s.social_orientation.supportingEvidence, s.self_perception.supportingEvidence),
    })
  }

  if (s.emotional_patterns.band === 'lower') {
    blindSpots.push({
      title: 'Fast reactions outrunning perspective',
      detail:
        'Visceral responsiveness makes feelings vivid and authentic, though immediate frustration can occasionally color unrelated decisions before passing.',
      evidence: s.emotional_patterns.supportingEvidence.slice(0, 3),
    })
  }

  if (s.interpersonal_tendencies.band === 'lower') {
    blindSpots.push({
      title: 'High self-reliance limiting shared leverage',
      detail:
        'Preferring full personal control protects high standards, yet occasionally leaves helpful collaborative shortcuts unused.',
      evidence: s.interpersonal_tendencies.supportingEvidence.slice(0, 3),
    })
  }

  if (s.adaptability.band === 'lower') {
    blindSpots.push({
      title: 'Friction during abrupt transitions',
      detail:
        'When external circumstances break carefully built routines, lingering frustration may slow down your pivot to practical backups.',
      evidence: s.adaptability.supportingEvidence.slice(0, 3),
    })
  }

  if (s.decision_making.band === 'lower') {
    blindSpots.push({
      title: 'Outrunning second-order trade-offs',
      detail:
        'Fast intuitive choices create helpful momentum, though occasionally a brief pause to scan hidden risks prevents avoidable rework.',
      evidence: s.decision_making.supportingEvidence.slice(0, 3),
    })
  }

  if (s.motivation.band === 'lower') {
    blindSpots.push({
      title: 'Leaving promising slow-burn efforts early',
      detail:
        'Protecting your immediate pace prevents burnout, yet long-horizon goals that pass through flat, unrewarded phases may lose traction.',
      evidence: s.motivation.supportingEvidence.slice(0, 3),
    })
  }

  if (s.self_perception.band === 'higher' && s.cognitive_style.band === 'higher') {
    blindSpots.push({
      title: 'Over-analyzing personal habits',
      detail:
        'Strong self-observation paired with analytical depth can occasionally turn healthy reflection into excessive self-monitoring.',
      evidence: mergeEvidence(s.self_perception.supportingEvidence, s.cognitive_style.supportingEvidence),
    })
  }

  if (s.cognitive_style.band === 'lower') {
    blindSpots.push({
      title: 'Skipping unfamiliar conceptual framing',
      detail:
        'Focusing tightly on immediate utility works efficiently in familiar lanes, though unfamiliar systemic problems can occasionally benefit from stepping back to test broader hypotheses.',
      evidence: s.cognitive_style.supportingEvidence.slice(0, 3),
    })
  }

  if (s.self_perception.band === 'lower') {
    blindSpots.push({
      title: 'Letting shifting rooms steer direction',
      detail:
        'Fluid openness makes adapting natural, yet noisy external expectations can occasionally pull focus before you check in with your own priorities.',
      evidence: s.self_perception.supportingEvidence.slice(0, 3),
    })
  }

  if (blindSpots.length < 3) {
    const analysis = analyzeProfileStructure(scoring)
    const top1 = analysis.ranked[0]
    const low1 = analysis.lowestAnchor
    const low2 = analysis.secondaryLowAnchor
    const topDef = DIMENSIONS_MAP[top1.dimensionId]
    const lowDef = DIMENSIONS_MAP[low1.dimensionId]
    const low2Def = DIMENSIONS_MAP[low2.dimensionId]

    if (top1.score >= 70 && low1.score >= 65) {
      blindSpots.push({
        title: 'Difficulty dialing down high engagement',
        detail: `With all eight dimensions elevated (led by ${topDef.name} at ${top1.score}), knowing when to deliberately under-invest in low-stakes tasks becomes essential.`,
        evidence: top1.supportingEvidence.slice(0, 3),
      })
    } else if (analysis.structure === 'lower-pole') {
      blindSpots.push({
        title: `Over-relying on ${lowDef.lowPoleLabel.toLowerCase()} defaults`,
        detail: `Anchoring strongly toward ${lowDef.lowPoleLabel.toLowerCase()} (${lowDef.name.toLowerCase()} at ${low1.score}/100) protects self-paced clarity, yet situations asking for active ${lowDef.highPoleLabel.toLowerCase()} may get postponed longer than intended.`,
        evidence: low1.supportingEvidence.slice(0, 3),
      })
      if (blindSpots.length < 2) {
        blindSpots.push({
          title: `Keeping ${low2Def.name.toLowerCase()} in narrow comfort bounds`,
          detail: `Because ${low2Def.name.toLowerCase()} (${low2.score}/100) sits quietly alongside your primary anchor, stretching gently toward ${low2Def.highPoleLabel.toLowerCase()} in low-stakes situations may unlock extra options.`,
          evidence: low2.supportingEvidence.slice(0, 3),
        })
      }
    } else {
      blindSpots.push({
        title: `Leaning passively on ${topDef.name.toLowerCase()} defaults`,
        detail: `Because ${topDef.name.toLowerCase()} (${top1.score}/100) sits highest in your profile, situations requiring ${lowDef.highPoleLabel.toLowerCase()} (${lowDef.name.toLowerCase()} at ${low1.score}/100) may get less instinctive attention.`,
        evidence: mergeEvidence(top1.supportingEvidence, low1.supportingEvidence),
      })
      blindSpots.push({
        title: 'Middle-range hesitation under time crunch',
        detail: `Holding moderate range across dimensions gives helpful versatility, though acute pressure between ${topDef.name.toLowerCase()} (${top1.score}) and ${lowDef.name.toLowerCase()} (${low1.score}) can delay declaring one firm priority.`,
        evidence: low1.supportingEvidence.slice(0, 2),
      })
    }
  }

  return blindSpots.slice(0, 4)
}

function buildContradictions(
  scoring: AssessmentScoringResult,
): Array<{ title: string; detail: string; evidence: EvidenceRef[] }> {
  const s = scoring.dimensions
  const contradictions: Array<{ title: string; detail: string; evidence: EvidenceRef[] }> = []

  for (const tension of scoring.consistency.notableTensions.slice(0, 2)) {
    contradictions.push({
      title: `Situational shift: ${tension.topicLabel}`,
      detail: `${tension.description} Rather than an inconsistency error, this often shows how context changes which habit takes the lead.`,
      evidence: tension.questionOrders.map((order) => ({
        questionId: `q${String(order).padStart(2, '0')}`,
        order,
        dimensionId: tension.dimension,
        summaryCue: tension.topicLabel,
      })),
    })
  }

  if (s.cognitive_style.band === 'higher' && s.adaptability.band === 'lower') {
    contradictions.push({
      title: 'Adventurous in thought, steady in daily routine',
      detail:
        'You enjoy questioning ideas and exploring possibilities mentally, yet still feel most grounded when everyday logistics remain predictable.',
      evidence: mergeEvidence(s.cognitive_style.supportingEvidence, s.adaptability.supportingEvidence),
    })
  }

  if (s.social_orientation.band === 'higher' && s.interpersonal_tendencies.band === 'lower') {
    contradictions.push({
      title: 'Socially energized yet selective with deeper trust',
      detail:
        'You may enjoy lively group energy and open conversation while still keeping firm personal boundaries before relying closely on others.',
      evidence: mergeEvidence(s.social_orientation.supportingEvidence, s.interpersonal_tendencies.supportingEvidence),
    })
  }

  if (s.motivation.band === 'higher' && s.self_perception.band === 'lower') {
    contradictions.push({
      title: 'Persistent drive alongside fluctuating self-confidence',
      detail:
        'You invest substantial long-term effort into meaningful goals, even while external critique or shifting expectations can briefly shake self-assurance.',
      evidence: mergeEvidence(s.motivation.supportingEvidence, s.self_perception.supportingEvidence),
    })
  }

  if (s.decision_making.band === 'higher' && s.emotional_patterns.band === 'lower') {
    contradictions.push({
      title: 'Careful thinker with vivid emotional undercurrents',
      detail:
        'Outwardly you lean toward structured reasoning and consequence mapping, even when disappointment or tension lingers intensely beneath the surface.',
      evidence: mergeEvidence(s.decision_making.supportingEvidence, s.emotional_patterns.supportingEvidence),
    })
  }

  if (s.self_perception.band === 'higher' && s.adaptability.band === 'higher') {
    contradictions.push({
      title: 'Rooted identity inside fluid change',
      detail:
        'You combine strong internal anchoring with readiness to pivot externally—staying flexible in methods without feeling unmoored in values.',
      evidence: mergeEvidence(s.self_perception.supportingEvidence, s.adaptability.supportingEvidence),
    })
  }

  if (contradictions.length === 0) {
    contradictions.push({
      title: 'Reinforcing rather than competing tendencies',
      detail:
        'Your profile shows relatively few sharp internal pulls in opposite directions. Most of your tendencies reinforce a consistent pace, though subtle shifts still appear when personal stakes change.',
      evidence: scoring.orderedDimensions[0].supportingEvidence.slice(0, 2),
    })
  }

  return contradictions.slice(0, 3)
}

function buildDevelopmentSuggestions(
  scoring: AssessmentScoringResult,
): Array<{ title: string; action: string; reflectionPrompt: string }> {
  const s = scoring.dimensions
  const suggestions: Array<{ title: string; action: string; reflectionPrompt: string }> = []
  const lowest = scoring.orderedDimensions[scoring.orderedDimensions.length - 1]

  if (lowest.score >= 72) {
    suggestions.push({
      title: 'Create deliberate low-investment zones',
      action:
        'Choose two ordinary areas each week where you intentionally keep effort simple and "good enough" rather than optimizing across all fronts.',
      reflectionPrompt:
        'Where is high capability quietly keeping me busy on things that don’t truly matter?',
    })
  }

  if (s.decision_making.band === 'higher' && s.adaptability.band !== 'higher') {
    suggestions.push({
      title: 'Practice low-stakes reversibility',
      action:
        'On minor weekly choices, test setting a 5-minute timebox and making a reversible choice without building a full contingency tree.',
      reflectionPrompt:
        'Where am I treating a reversible experiment as though it were permanent?',
    })
  } else if (s.decision_making.band === 'lower') {
    suggestions.push({
      title: 'Insert a two-minute pre-mortem',
      action:
        'Before committing to an exciting fast choice, jot down one possible downside and one quick safeguard.',
      reflectionPrompt:
        'If this choice hits an unexpected snag next month, what is the likeliest reason why?',
    })
  }

  if (s.social_orientation.band === 'lower') {
    suggestions.push({
      title: 'Share drafts before they feel polished',
      action:
        'Pick one work-in-progress each month to share briefly with a trusted person before finishing every detail alone.',
      reflectionPrompt:
        'Which problem am I carrying completely alone out of habit rather than necessity?',
    })
  } else if (s.social_orientation.band === 'higher') {
    suggestions.push({
      title: 'Protect brief quiet debrief windows',
      action:
        'After lively group discussions, spend ten unscheduled minutes alone before finalizing big personal commitments.',
      reflectionPrompt:
        'What felt energizing in the room versus what genuinely matters to me tomorrow?',
    })
  }

  if (s.emotional_patterns.band === 'lower' || s.self_perception.band === 'lower') {
    suggestions.push({
      title: 'Name the signal before the story',
      action:
        'When frustration or self-doubt hits, label the specific feeling in two plain words ("disappointed and rushed") before interpreting what it means.',
      reflectionPrompt:
        'Is this reaction pointing to a real values conflict, or mostly fatigue and surprise?',
    })
  }

  if (s.motivation.band === 'lower') {
    suggestions.push({
      title: 'Design smaller bridges through plateaus',
      action:
        'Rather than relying on big multi-month surges, tie one meaningful habit to a tiny 15-minute rhythm on low-energy days.',
      reflectionPrompt:
        'What makes a slow stretch feel worthwhile to me even when novelty wears off?',
    })
  } else if (s.motivation.band === 'higher' && s.adaptability.band === 'higher') {
    suggestions.push({
      title: 'Prune one active pursuit deliberately',
      action:
        'Review current projects and intentionally pause or close one secondary effort so your top ambition keeps deep focus.',
      reflectionPrompt:
        'Which commitment am I keeping mainly because I enjoy starting new momentum?',
    })
  }

  if (s.interpersonal_tendencies.band === 'lower') {
    suggestions.push({
      title: 'Test calibrated delegation',
      action:
        'Delegate or co-own one non-critical slice of a task while clarifying outcomes upfront instead of controlling every step.',
      reflectionPrompt:
        'Where does self-reliance serve me well, and where is it costing unnecessary bandwidth?',
    })
  } else if (s.interpersonal_tendencies.band === 'higher' && s.emotional_patterns.band === 'higher') {
    suggestions.push({
      title: 'Practice voicing candid preference early',
      action:
        'In a collaborative setting this week, share your honest preference early before naturally shifting into accommodating mode.',
      reflectionPrompt:
        'Where does smooth empathy quietly hide what I actually want from the outcome?',
    })
  }

  if (s.cognitive_style.band === 'higher' && suggestions.length < 4) {
    suggestions.push({
      title: 'Convert one abstract curiosity into a concrete test',
      action:
        'Pick one open idea you have been exploring conceptually and run a tiny tangible test within 48 hours.',
      reflectionPrompt:
        'What can I only learn by putting this theory into practice rather than thinking further?',
    })
  }

  if (s.adaptability.band === 'lower' && suggestions.length < 4) {
    suggestions.push({
      title: 'Build a modular backup habit',
      action:
        'Pre-select one simple "Plan B" version of an important weekly routine so disruptions feel manageable rather than all-or-nothing.',
      reflectionPrompt:
        'What stays stable in my priorities even when my daily schedule breaks?',
    })
  }

  if (suggestions.length < 3) {
    suggestions.push({
      title: 'Audit intention-to-action alignment weekly',
      action:
        'Once a week, compare one intention you set on Monday with what actually happened by Friday—adjusting scope kindly rather than forcing willpower.',
      reflectionPrompt:
        'What pattern showed up repeatedly in my choices this week without me noticing?',
    })
    suggestions.push({
      title: 'Explore an unfamiliar viewpoint deliberately',
      action:
        'Read or ask calmly about one perspective you instinctively disagree with, summarizing its strongest logic before responding.',
      reflectionPrompt:
        'What makes sense inside this other person’s frame of reference?',
    })
  }

  return suggestions.slice(0, 4)
}

function buildLimitationsSummary(scoring: AssessmentScoringResult): string {
  const parts: string[] = [
    'Self-reported reflections capture your perspective at one point in time rather than permanent psychological traits.',
  ]
  if (scoring.consistency.pairsEvaluated > 0 && scoring.consistency.score < 55) {
    parts.push(
      `Your internal response consistency (${scoring.consistency.score}%) shows notable situational variation, so treat dimension averages as flexible tendencies rather than uniform habits.`,
    )
  }
  if (scoring.measurementConfidence.level === 'tentative') {
    parts.push(
      'Because differentiation across prompts was relatively tight or incomplete, interpret subtle score gaps cautiously.',
    )
  }
  parts.push(
    'INSIDE YOU is a custom exploration framework conceptually informed by personality research (such as the Big Five), not a clinically validated diagnostic measure.',
  )
  return parts.join(' ')
}

export function generatePersonalizedReport(
  scoring: AssessmentScoringResult,
  answers: Record<string, string> = {},
  questions: AssessmentQuestion[] = ASSESSMENT_QUESTIONS,
  assessmentDateIso?: string,
): PersonalizedProfileReport {
  const archetype = generateArchetype(scoring)
  const overallSummary = buildOverallSummary(scoring)
  const dominantTendencies = buildDominantTendencies(scoring)

  const dimensionNarratives = {} as PersonalizedProfileReport['dimensionNarratives']
  for (const dimId of DIMENSION_IDS) {
    dimensionNarratives[dimId] = buildDimensionNarrative(dimId, scoring)
  }

  const strengths = buildStrengths(scoring)
  const blindSpots = buildBlindSpots(scoring)
  const contradictions = buildContradictions(scoring)
  const paradoxes = detectPersonalityParadoxes(answers, scoring, questions)
  const selfVsBehaviour = analyzeSelfVsBehaviour(answers, questions)
  const hiddenPatterns = detectHiddenPatterns(scoring, selfVsBehaviour)
  const uncomfortableTruths = buildUncomfortableTruths(scoring, selfVsBehaviour)
  const reflectionRoomPrompts = buildReflectionRoomPrompts(
    scoring,
    paradoxes,
    selfVsBehaviour,
    uncomfortableTruths,
  )
  const identityCard = buildIdentityCard(
    archetype.title,
    archetype.subtitle,
    scoring,
    assessmentDateIso,
  )
  const developmentSuggestions = buildDevelopmentSuggestions(scoring)
  const limitationsSummary = buildLimitationsSummary(scoring)

  return {
    archetypeTitle: archetype.title,
    archetypeSubtitle: archetype.subtitle,
    overallSummary,
    dominantTendencies,
    dimensionNarratives,
    strengths,
    blindSpots,
    contradictions,
    paradoxes,
    selfVsBehaviour,
    hiddenPatterns,
    uncomfortableTruths,
    reflectionRoomPrompts,
    identityCard,
    developmentSuggestions,
    limitationsSummary,
    disclaimer:
      'INSIDE YOU is a structured self-reflection framework, not a clinically validated diagnostic instrument. Archetype titles and dimension interpretations are editorial summaries based on your self-reported responses today—meant to spark thoughtful reflection rather than define permanent traits or inform medical, academic, or employment decisions.',
  }
}
