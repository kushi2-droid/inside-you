import {
  CHARACTER_CATEGORIES,
  type CategoryMatchBundle,
  type CharacterCategory,
  type CharacterMatchReport,
  type CharacterProfile,
} from '../data/characterMirror/index.ts'
import type { DimensionId } from '../types/assessment.ts'
import {
  buildCharacterMatchReport,
  scoreCharacterCandidate,
  type ScoredCharacterCandidate,
} from './characterMirror.ts'

export type LibrarySortOption = 'curated' | 'alignment' | 'az' | 'za'

export interface LibraryFilterOptions {
  searchQuery: string
  category: CharacterCategory | 'all'
  universeOrRegion: string
  recommendedOnly: boolean
  recommendedIds?: ReadonlySet<string>
  alignmentById?: ReadonlyMap<string, number>
  sortBy: LibrarySortOption
}

export interface LibraryAlignmentSummary {
  alignmentById: Map<string, number>
  scoredById: Map<string, ScoredCharacterCandidate>
  recommendedIds: Set<string>
}

export function computeLibraryAlignmentSummary(
  userScores: Record<DimensionId, number>,
  characters: CharacterProfile[],
  matchesByCategory?: Record<CharacterCategory, CategoryMatchBundle> | null,
): LibraryAlignmentSummary {
  const alignmentById = new Map<string, number>()
  const scoredById = new Map<string, ScoredCharacterCandidate>()
  const recommendedIds = new Set<string>()

  const perCategory = new Map<CharacterCategory, ScoredCharacterCandidate[]>()
  for (const cat of CHARACTER_CATEGORIES) {
    perCategory.set(cat, [])
  }

  for (const char of characters) {
    const scored = scoreCharacterCandidate(userScores, char)
    if (!scored) continue
    alignmentById.set(char.id, scored.alignmentIndex)
    scoredById.set(char.id, scored)
    perCategory.get(char.category)?.push(scored)
  }

  if (matchesByCategory) {
    for (const cat of CHARACTER_CATEGORIES) {
      const b = matchesByCategory[cat]
      if (b?.primary) recommendedIds.add(b.primary.character.id)
      if (b?.secondary) recommendedIds.add(b.secondary.character.id)
    }
  }

  // Highlight the most genuinely aligned matches (up to top 4 per category, prioritizing >= 74 alignment)
  for (const cat of CHARACTER_CATEGORIES) {
    const ranked = [...(perCategory.get(cat) ?? [])].sort((a, b) => {
      if (b.alignmentIndex !== a.alignmentIndex) return b.alignmentIndex - a.alignmentIndex
      return a.weightedMad - b.weightedMad
    })
    for (let i = 0; i < ranked.length; i++) {
      const item = ranked[i]
      if (i < 3 || (i < 4 && item.alignmentIndex >= 74)) {
        recommendedIds.add(item.character.id)
      }
    }
  }

  return { alignmentById, scoredById, recommendedIds }
}

export function getLibraryFilterOptions(
  characters: CharacterProfile[],
  category: CharacterCategory | 'all',
): { subRegions: string[]; universes: string[] } {
  const subRegionsSet = new Set<string>()
  const universesSet = new Set<string>()

  for (const char of characters) {
    if (category !== 'all' && char.category !== category) continue
    subRegionsSet.add(char.subRegion)
    universesSet.add(char.universe)
  }

  return {
    subRegions: Array.from(subRegionsSet).sort((a, b) => a.localeCompare(b)),
    universes: Array.from(universesSet).sort((a, b) => a.localeCompare(b)),
  }
}

export function filterAndSortCharacters(
  characters: CharacterProfile[],
  options: LibraryFilterOptions,
): CharacterProfile[] {
  const q = options.searchQuery.trim().toLowerCase()

  const filtered = characters.filter((char) => {
    if (options.category !== 'all' && char.category !== options.category) {
      return false
    }
    if (
      options.universeOrRegion !== 'all' &&
      char.subRegion !== options.universeOrRegion &&
      char.universe !== options.universeOrRegion
    ) {
      return false
    }
    if (options.recommendedOnly) {
      if (!options.recommendedIds || !options.recommendedIds.has(char.id)) {
        return false
      }
    }
    if (!q) return true

    const haystack = [
      char.name,
      char.universe,
      char.subRegion,
      char.shortIntro,
      char.personalityDescription,
      ...char.coreValues,
      ...char.strengths,
    ]
      .join(' ')
      .toLowerCase()

    return haystack.includes(q)
  })

  if (options.sortBy === 'curated') {
    return filtered
  }

  const copy = [...filtered]
  if (options.sortBy === 'az') {
    copy.sort((a, b) => a.name.localeCompare(b.name))
    return copy
  }

  if (options.sortBy === 'za') {
    copy.sort((a, b) => b.name.localeCompare(a.name))
    return copy
  }

  if (options.sortBy === 'alignment') {
    copy.sort((a, b) => {
      const scoreA = options.alignmentById?.get(a.id) ?? -1
      const scoreB = options.alignmentById?.get(b.id) ?? -1
      if (scoreB !== scoreA) return scoreB - scoreA
      return a.name.localeCompare(b.name)
    })
    return copy
  }

  return copy
}

export function groupCharactersByCategory(
  characters: CharacterProfile[],
): Array<{ category: CharacterCategory; items: CharacterProfile[] }> {
  const groups: Array<{ category: CharacterCategory; items: CharacterProfile[] }> = []

  for (const cat of CHARACTER_CATEGORIES) {
    const items = characters.filter((c) => c.category === cat)
    if (items.length > 0) {
      groups.push({ category: cat, items })
    }
  }

  return groups
}

export function resolveCharacterDetailReport(
  character: CharacterProfile,
  canGenerateReport: boolean,
  existingReportsById: ReadonlyMap<string, CharacterMatchReport>,
  scoredById: ReadonlyMap<string, ScoredCharacterCandidate>,
): CharacterMatchReport | null {
  if (!canGenerateReport) return null

  const existing = existingReportsById.get(character.id)
  if (existing) return existing

  const candidate = scoredById.get(character.id)
  if (!candidate) return null

  const inferredRole = candidate.alignmentIndex < 52 ? 'contrasting' : 'secondary'
  return buildCharacterMatchReport(candidate, inferredRole)
}
