import type { DimensionId } from '../../types/assessment.ts'

export const CHARACTER_CATEGORIES = ['movies', 'superheroes', 'mythology'] as const

export type CharacterCategory = (typeof CHARACTER_CATEGORIES)[number]

export const CHARACTER_CATEGORY_META: Record<
  CharacterCategory,
  {
    id: CharacterCategory
    label: string
    shortLabel: string
    eyebrow: string
    description: string
    culturalNote?: string
  }
> = {
  movies: {
    id: 'movies',
    label: 'Movie Characters',
    shortLabel: 'Movies',
    eyebrow: 'Indian & International Cinema',
    description:
      'Literary and cinematic portraits across Telugu, Hindi, Tamil, and international films—focused on choices, growth arcs, and inner habits.',
  },
  superheroes: {
    id: 'superheroes',
    label: 'Superheroes',
    shortLabel: 'Superheroes',
    eyebrow: 'Marvel, DC & Classic Comics',
    description:
      'Compares leadership, moral burden, emotional style, and everyday judgment under pressure—never superpowers or popularity.',
  },
  mythology: {
    id: 'mythology',
    label: 'Hindu Mythology',
    shortLabel: 'Hindu Mythology',
    eyebrow: 'Epic Literature & Philosophical Parallel',
    description:
      'Thoughtful literary and philosophical parallels drawn from Mahabharata, Ramayana, and Puranic storytelling traditions.',
    culturalNote:
      'These comparisons explore literary, ethical, and human behavioural themes across varied classical and regional tellings. They never equate users with deities, rank traditions, or assert a single literal scriptural reading.',
  },
}

/**
 * Internal editorial reference point for matching a character portrayal against a dimension.
 * Higher weights (up to 1.0) signify dimensions strongly evidenced in the character's canon actions;
 * lower weights (or omitted entries) signify ambiguous or less central traits.
 * Not presented as an objective psychometric measurement of the fictional/mythological figure.
 */
export interface CharacterDimensionAnchor {
  score: number
  weight: number
  rationale: string
}

export interface CharacterProfile {
  id: string
  name: string
  category: CharacterCategory
  universe: string
  subRegion: string
  imagePath: string
  imageAlt: string
  shortIntro: string
  personalityDescription: string
  dominantDimensions: DimensionId[]
  secondaryDimensions: DimensionId[]
  behaviouralPatterns: string[]
  coreValues: string[]
  strengths: string[]
  limitationsOrContradictions: string[]
  matchingExplanation: string
  interestingConnectionCue: string
  reflectionQuestion: string
  dimensionProfile: Partial<Record<DimensionId, CharacterDimensionAnchor>>
  evidenceRules: string[]
  sourceNotes: string
}

export function createCharacterImageMeta(
  id: string,
  name: string,
  category: CharacterCategory,
  motifDescription: string,
): { imagePath: string; imageAlt: string } {
  return {
    imagePath: `./characters/${category}/${id}.svg`,
    imageAlt: `Stylized 3:4 portrait illustration for ${name} featuring ${motifDescription}`,
  }
}

export const CHARACTER_FALLBACK_IMAGES: Record<CharacterCategory, string> = {
  movies: './characters/fallbacks/movies-fallback.svg',
  superheroes: './characters/fallbacks/superheroes-fallback.svg',
  mythology: './characters/fallbacks/mythology-fallback.svg',
}

export type SimilarityLabel =
  | 'Strong resemblance'
  | 'Noticeable resemblance'
  | 'Partial resemblance'
  | 'Interesting contrast'

export interface DimensionConnectionDetail {
  dimensionId: DimensionId
  dimensionName: string
  userScore: number
  characterScore: number
  difference: number
  userTendencyLabel: string
  characterTendencyLabel: string
  resemblanceExplanation: string
}

export interface CharacterMatchReport {
  character: CharacterProfile
  role: 'primary' | 'secondary' | 'contrasting'
  alignmentIndex: number
  similarityLabel: SimilarityLabel
  whyThisCharacter: string
  sharedTraits: string[]
  dimensionConnections: DimensionConnectionDetail[]
  whereYouDiffer: Array<{
    dimensionId: DimensionId
    dimensionName: string
    userScore: number
    characterScore: number
    difference: number
    differenceExplanation: string
  }>
  interestingConnection: string
  reflectionQuestion: string
}

export interface CategoryMatchBundle {
  category: CharacterCategory
  primary: CharacterMatchReport | null
  secondary: CharacterMatchReport | null
  contrasting: CharacterMatchReport | null
  noMatchReason?: string
}

export interface CharacterMirrorScenarioChoice {
  id: string
  label: string
  detail: string
  dimensionOffsets: Partial<Record<DimensionId, number>>
}

export interface CharacterMirrorScenario {
  id: string
  order: number
  theme: string
  prompt: string
  choices: CharacterMirrorScenarioChoice[]
}
