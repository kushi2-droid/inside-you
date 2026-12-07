import { HINDU_MYTHOLOGY_CHARACTERS } from './hinduMythology.ts'
import { MOVIE_CHARACTERS } from './movieCharacters.ts'
import { SUPERHERO_CHARACTERS } from './superheroes.ts'
import {
  CHARACTER_CATEGORIES,
  CHARACTER_CATEGORY_META,
  CHARACTER_FALLBACK_IMAGES,
  type CharacterCategory,
  type CharacterMirrorScenario,
  type CharacterProfile,
} from './characterTypes.ts'

export { CHARACTER_CATEGORIES, CHARACTER_CATEGORY_META, CHARACTER_FALLBACK_IMAGES }
export type * from './characterTypes.ts'
export { MOVIE_CHARACTERS } from './movieCharacters.ts'
export { SUPERHERO_CHARACTERS } from './superheroes.ts'
export { HINDU_MYTHOLOGY_CHARACTERS } from './hinduMythology.ts'

export const ALL_CHARACTERS: CharacterProfile[] = [
  ...MOVIE_CHARACTERS,
  ...SUPERHERO_CHARACTERS,
  ...HINDU_MYTHOLOGY_CHARACTERS,
]

export const CHARACTERS_BY_CATEGORY: Record<CharacterCategory, CharacterProfile[]> = {
  movies: MOVIE_CHARACTERS,
  superheroes: SUPERHERO_CHARACTERS,
  mythology: HINDU_MYTHOLOGY_CHARACTERS,
}

/**
 * Optional behavioral refinement scenarios (Section 10).
 * Explores reactions to uncertainty, responsibility, conflict, loyalty, leadership, and tough values.
 * Never asks "which character do you like?" and never alters original 50-question scores.
 */
export const CHARACTER_MIRROR_SCENARIOS: CharacterMirrorScenario[] = [
  {
    id: 'cm_q1',
    order: 1,
    theme: 'Reactions to Uncertainty',
    prompt:
      'An ambitious shared effort suddenly loses its original roadmap overnight with conflicting facts on the table. How do you most naturally steady the situation?',
    choices: [
      {
        id: 'a',
        label: 'Map hidden constraints calmly before touching anything',
        detail: 'Trace causal risks systematically and lay out two clean contingency branches.',
        dimensionOffsets: { decision_making: 6, cognitive_style: 4, adaptability: -2 },
      },
      {
        id: 'b',
        label: 'Improvise a fresh small experiment right away',
        detail: 'Pivot fast on immediate instincts and adjust as live feedback arrives.',
        dimensionOffsets: { adaptability: 6, cognitive_style: 4, decision_making: -5 },
      },
      {
        id: 'c',
        label: 'Gather allies calmly and check morale first',
        detail: 'Calm everyone’s pulse, align shared intent, and coordinate practical roles.',
        dimensionOffsets: { emotional_patterns: 5, interpersonal_tendencies: 5, social_orientation: 4 },
      },
      {
        id: 'd',
        label: 'Take quiet solo ownership of one critical piece',
        detail: 'Step away from noisy debate and stabilize what is directly inside your hands.',
        dimensionOffsets: { social_orientation: -5, motivation: 4, interpersonal_tendencies: -4 },
      },
    ],
  },
  {
    id: 'cm_q2',
    order: 2,
    theme: 'Responsibility & Moral Burden',
    prompt:
      'A messy error surfaces under intense public pressure—someone else overlooked a warning you tried subtly to flag earlier. What instinct takes the lead?',
    choices: [
      {
        id: 'a',
        label: 'Step forward calmly to absorb pressure and shield vulnerable teammates',
        detail: 'Take joint responsibility visibly, then privately fix root processes later.',
        dimensionOffsets: { interpersonal_tendencies: 6, emotional_patterns: 5, self_perception: 4 },
      },
      {
        id: 'b',
        label: 'Lay out plain facts bluntly without softening where the miss happened',
        detail: 'Prioritize unmistakable accuracy and direct accountability over polite smoothing.',
        dimensionOffsets: { cognitive_style: 4, interpersonal_tendencies: -5, decision_making: 4 },
      },
      {
        id: 'c',
        label: 'Retreat quietly and work overtime alone until the fault is fixed',
        detail: 'Conserve energy away from blame and quietly rebuild reliability.',
        dimensionOffsets: { social_orientation: -6, motivation: 5, emotional_patterns: -2 },
      },
      {
        id: 'd',
        label: 'Feel the sting sharply, then throw restless energy into rapid redesign',
        detail: 'Turn urgent frustration into fast rebuilding so it cannot recur.',
        dimensionOffsets: { emotional_patterns: -5, adaptability: 5, decision_making: -4 },
      },
    ],
  },
  {
    id: 'cm_q3',
    order: 3,
    theme: 'Navigating Conflict & Dissent',
    prompt:
      'A respected senior voice backs a flattering but flawed decision while peers stay politely silent. How do you respond?',
    choices: [
      {
        id: 'a',
        label: 'Pose calm analytical questions exposing downstream consequences',
        detail: 'Test assumptions politely yet firmly using clear logic.',
        dimensionOffsets: { cognitive_style: 5, decision_making: 5, emotional_patterns: 3 },
      },
      {
        id: 'b',
        label: 'Speak out candidly right in the room on principle',
        detail: 'Refuse false silence even if candid truth ruffles hierarchy.',
        dimensionOffsets: { self_perception: 5, emotional_patterns: -4, motivation: 3 },
      },
      {
        id: 'c',
        label: 'Speak privately afterward to bridge dignity without public shame',
        detail: 'Protect trust while calmly surfacing honest concerns one-on-one.',
        dimensionOffsets: { interpersonal_tendencies: 5, emotional_patterns: 4, social_orientation: -3 },
      },
      {
        id: 'd',
        label: 'Hold personal independence and build a quiet practical alternative',
        detail: 'Avoid futile room politics and let concrete proof settle it later.',
        dimensionOffsets: { social_orientation: -4, interpersonal_tendencies: -5, motivation: 4 },
      },
    ],
  },
  {
    id: 'cm_q4',
    order: 4,
    theme: 'Loyalty vs. Unpopular Truth',
    prompt:
      'An old promise to someone loyal begins colliding with an emerging ethical harm. Which tension weighs heaviest?',
    choices: [
      {
        id: 'a',
        label: 'Update the arrangement honestly—compassion outranks rigid past vows',
        detail: 'Accept personal awkwardness rather than upholding blind harm.',
        dimensionOffsets: { adaptability: 5, cognitive_style: 4, interpersonal_tendencies: 4 },
      },
      {
        id: 'b',
        label: 'Carry personal pain rather than ever breaking your given word',
        detail: 'Honor promises relentlessly even inside agonizing cost.',
        dimensionOffsets: { adaptability: -6, self_perception: 5, motivation: 4 },
      },
      {
        id: 'c',
        label: 'Try creatively reframing options to protect both truth and loyalty',
        detail: 'Hunt persistently for an unorthodox third path before forcing either extreme.',
        dimensionOffsets: { cognitive_style: 6, adaptability: 4, interpersonal_tendencies: 3 },
      },
      {
        id: 'd',
        label: 'Stand fiercely by your closest bond through the storm',
        detail: 'Prioritize visceral fidelity to trusted people even under harsh criticism.',
        dimensionOffsets: { emotional_patterns: -5, interpersonal_tendencies: 3, decision_making: -4 },
      },
    ],
  },
  {
    id: 'cm_q5',
    order: 5,
    theme: 'Leadership & Everyday Energy',
    prompt:
      'When stepping up to guide an uneven group through a grueling month, what natural mode fits you best?',
    choices: [
      {
        id: 'a',
        label: 'Lead openly with warm humor and visible morale',
        detail: 'Keep shared energy lifted and turn isolation into collective camaraderie.',
        dimensionOffsets: { social_orientation: 6, interpersonal_tendencies: 5, adaptability: 3 },
      },
      {
        id: 'b',
        label: 'Anchor clearly with quiet personal consistency and calm boundaries',
        detail: 'Set steady expectations, protect predictable rhythm, and back peers calmly.',
        dimensionOffsets: { emotional_patterns: 5, decision_making: 5, adaptability: -3 },
      },
      {
        id: 'c',
        label: 'Lead through deep expertise, clear models, and sharp autonomous standards',
        detail: 'Contribute strongest insight quietly rather than managing social chatter.',
        dimensionOffsets: { cognitive_style: 6, social_orientation: -5, motivation: 4 },
      },
      {
        id: 'd',
        label: 'Operate directly hands-on in concrete ground tasks beside everyone',
        detail: 'Skip abstract speeches and let tangible hard work speak first.',
        dimensionOffsets: { cognitive_style: -6, motivation: 4, decision_making: -3 },
      },
    ],
  },
  {
    id: 'cm_q6',
    order: 6,
    theme: 'Self-Clarity After Hard Setback',
    prompt:
      'After giving huge effort to a goal that ends unexpectedly short, what inner pattern takes over during recovery?',
    choices: [
      {
        id: 'a',
        label: 'Examine flaws relentlessly in private so you return smarter',
        detail: 'Detach calmly into objective analysis without wallowing.',
        dimensionOffsets: { cognitive_style: 5, emotional_patterns: 5, social_orientation: -4 },
      },
      {
        id: 'b',
        label: 'Feel the disappointment acutely and use honest intensity as fuel',
        detail: 'Stay vividly awake to what mattered without numbing emotion.',
        dimensionOffsets: { emotional_patterns: -6, motivation: 5, self_perception: 2 },
      },
      {
        id: 'c',
        label: 'Debrief with trusted people and restore light momentum quickly',
        detail: 'Reconnect warmly, laugh gently at perfectionism, and move onward.',
        dimensionOffsets: { social_orientation: 5, adaptability: 5, emotional_patterns: 4 },
      },
      {
        id: 'd',
        label: 'Step back calmly to re-check whether the goal truly matched your values',
        detail: 'Protect present pace and realign quietly with what lasts.',
        dimensionOffsets: { self_perception: 6, motivation: -4, decision_making: 3 },
      },
    ],
  },
]
