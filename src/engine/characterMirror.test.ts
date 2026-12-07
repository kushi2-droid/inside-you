import { describe, expect, it } from 'vitest'
import {
  ALL_CHARACTERS,
  CHARACTER_CATEGORIES,
  CHARACTER_FALLBACK_IMAGES,
  CHARACTER_MIRROR_SCENARIOS,
  type CharacterProfile,
} from '../data/characterMirror/index.ts'
import { DIMENSIONS } from '../data/dimensions.ts'
import {
  computeLibraryAlignmentSummary,
  filterAndSortCharacters,
  groupCharactersByCategory,
  resolveCharacterDetailReport,
} from './characterLibrary.ts'
import {
  applyCharacterMirrorRefinement,
  classifySimilarityLabel,
  computeCategoryMatches,
  extractScoreMap,
  generateCharacterMirrorMatches,
  runCharacterMirrorAudit,
  scoreCharacterCandidate,
} from './characterMirror.ts'
import { runAllSyntheticProfiles } from './syntheticLab.ts'
import { DIMENSION_IDS, type DimensionId } from '../types/assessment.ts'

const ALL_PROFILES = runAllSyntheticProfiles()
function getProfileByCode(code: string) {
  const found = ALL_PROFILES.find((p) => p.spec.code === code)
  if (!found) throw new Error(`Missing synthetic profile ${code}`)
  return found
}

const ORIGINAL_36_IDS = [
  'mov_rancho',
  'mov_amarendra_bahubali',
  'mov_mahendra_bahubali',
  'mov_sitarama_raju',
  'mov_rani_mehra',
  'mov_munna_bhai',
  'mov_sherlock_holmes',
  'mov_hermione_granger',
  'mov_forrest_gump',
  'mov_rocky_balboa',
  'mov_naina_talwar',
  'mov_ved_vardhan',
  'sup_spiderman',
  'sup_ironman',
  'sup_captain_america',
  'sup_batman',
  'sup_superman',
  'sup_doctor_strange',
  'sup_black_panther',
  'sup_wonder_woman',
  'sup_flash',
  'sup_daredevil',
  'sup_black_widow',
  'sup_wolverine',
  'myt_krishna',
  'myt_arjuna',
  'myt_karna',
  'myt_rama',
  'myt_hanuman',
  'myt_bhishma',
  'myt_yudhishthira',
  'myt_draupadi',
  'myt_vidura',
  'myt_kunti',
  'myt_lakshmana',
  'myt_ravana',
] as const

function makeScoreMap(
  fillOrOverrides: number | Partial<Record<DimensionId, number>>,
): Record<DimensionId, number> {
  const base = {} as Record<DimensionId, number>
  for (const d of DIMENSION_IDS) {
    base[d] = typeof fillOrOverrides === 'number' ? fillOrOverrides : 50
  }
  if (typeof fillOrOverrides !== 'number') {
    for (const [k, v] of Object.entries(fillOrOverrides) as Array<[DimensionId, number]>) {
      base[k] = v
    }
  }
  return base
}

describe('Character Mirror matching engine & Visual Library (Phase 3 Expanded)', () => {
  it('1. maintains balanced expanded database integrity across 78 characters (26 per category) with zero near-duplicates and preserves all 36 originals', () => {
    const audit = runCharacterMirrorAudit()
    expect(audit.totalCharacters).toBe(78)
    expect(audit.countsByCategory.movies).toBe(26)
    expect(audit.countsByCategory.superheroes).toBe(26)
    expect(audit.countsByCategory.mythology).toBe(26)
    expect(audit.completenessIssues).toEqual([])
    expect(audit.nearDuplicatePairs).toEqual([])

    const ids = ALL_CHARACTERS.map((c) => c.id)
    expect(new Set(ids).size).toBe(78)
    for (const originalId of ORIGINAL_36_IDS) {
      expect(ids).toContain(originalId)
    }

    for (const cat of CHARACTER_CATEGORIES) {
      for (const dim of DIMENSION_IDS) {
        expect(audit.dimensionCoverageByCategory[cat][dim]).toBeGreaterThanOrEqual(24)
      }
    }
  })

  it('2. defines unique relative 3:4 portrait paths, fallback paths, and descriptive alt text across all 78 characters', () => {
    const seenPaths = new Set<string>()
    for (const char of ALL_CHARACTERS) {
      expect(char.imagePath).toMatch(/^\.\/characters\/(movies|superheroes|mythology)\/[a-z0-9_]+\.svg$/)
      expect(seenPaths.has(char.imagePath)).toBe(false)
      seenPaths.add(char.imagePath)
      expect(char.imageAlt).toContain(char.name)
      expect(char.imageAlt.length).toBeGreaterThan(25)
    }

    for (const cat of CHARACTER_CATEGORIES) {
      expect(CHARACTER_FALLBACK_IMAGES[cat]).toBe(`./characters/fallbacks/${cat}-fallback.svg`)
    }
  })

  it('3. matches deterministically and produces identical primary/secondary/contrasting outputs across repeated calls', () => {
    const p01 = getProfileByCode('P01')
    const run1 = generateCharacterMirrorMatches(p01.scoring)
    const run2 = generateCharacterMirrorMatches(p01.scoring)

    for (const cat of CHARACTER_CATEGORIES) {
      expect(run1.matchesByCategory[cat].primary?.character.id).toBe(
        run2.matchesByCategory[cat].primary?.character.id,
      )
      expect(run1.matchesByCategory[cat].primary?.alignmentIndex).toBe(
        run2.matchesByCategory[cat].primary?.alignmentIndex,
      )
      expect(run1.matchesByCategory[cat].secondary?.character.id).toBe(
        run2.matchesByCategory[cat].secondary?.character.id,
      )
      expect(run1.matchesByCategory[cat].contrasting?.character.id ?? null).toBe(
        run2.matchesByCategory[cat].contrasting?.character.id ?? null,
      )
    }
  })

  it('4. handles 0 and 100 boundary scores without NaN, overflow, or invalid labels', () => {
    const allZero = makeScoreMap(0)
    const allHundred = makeScoreMap(100)

    const zeroResult = generateCharacterMirrorMatches(allZero)
    const hundredResult = generateCharacterMirrorMatches(allHundred)

    for (const dim of DIMENSION_IDS) {
      expect(zeroResult.usedScores[dim]).toBe(0)
      expect(hundredResult.usedScores[dim]).toBe(100)
    }

    for (const char of ALL_CHARACTERS) {
      const s0 = scoreCharacterCandidate(allZero, char)
      const s100 = scoreCharacterCandidate(allHundred, char)
      expect(s0).not.toBeNull()
      expect(s100).not.toBeNull()
      expect(s0!.alignmentIndex).toBeGreaterThanOrEqual(0)
      expect(s0!.alignmentIndex).toBeLessThanOrEqual(100)
      expect(s100!.alignmentIndex).toBeGreaterThanOrEqual(0)
      expect(s100!.alignmentIndex).toBeLessThanOrEqual(100)
    }
  })

  it('5. rejects characters with fewer than 3 validly mapped dimensions cleanly rather than forcing fake similarity', () => {
    const partialChar: CharacterProfile = {
      ...ALL_CHARACTERS[0],
      id: 'test_sparse',
      dimensionProfile: {
        cognitive_style: { score: 80, weight: 1, rationale: 'Sparse test' },
        motivation: { score: 85, weight: 1, rationale: 'Sparse test' },
      },
    }

    const res = scoreCharacterCandidate(makeScoreMap(82), partialChar)
    expect(res).toBeNull()

    const bundle = computeCategoryMatches(makeScoreMap(82), 'movies', [partialChar])
    expect(bundle.primary).toBeNull()
    expect(bundle.noMatchReason).toBeTruthy()
  })

  it('6. strictly filters category matching so movie, superhero, and mythology pools never leak across categories', () => {
    const p02 = getProfileByCode('P02')
    const result = generateCharacterMirrorMatches(p02.scoring)

    for (const cat of CHARACTER_CATEGORIES) {
      const b = result.matchesByCategory[cat]
      expect(b.primary?.character.category).toBe(cat)
      if (b.secondary) expect(b.secondary.character.category).toBe(cat)
      if (b.contrasting) expect(b.contrasting.character.category).toBe(cat)
    }
  })

  it('7. selects Primary Match cleanly with higher alignment than Secondary and ensures Secondary is meaningfully differentiated', () => {
    const p01 = getProfileByCode('P01')
    const res = generateCharacterMirrorMatches(p01.scoring)
    for (const cat of CHARACTER_CATEGORIES) {
      const b = res.matchesByCategory[cat]
      expect(b.primary).not.toBeNull()
      expect(b.secondary).not.toBeNull()
      expect(b.primary!.character.id).not.toBe(b.secondary!.character.id)
      expect(b.primary!.alignmentIndex).toBeGreaterThanOrEqual(b.secondary!.alignmentIndex)
      expect(b.primary!.whyThisCharacter.length).toBeGreaterThan(20)
      expect(b.primary!.sharedTraits.length).toBeGreaterThanOrEqual(2)
      expect(b.primary!.dimensionConnections.length).toBeGreaterThanOrEqual(2)
      expect(b.primary!.reflectionQuestion.length).toBeGreaterThan(10)
    }
  })

  it('8. selects Contrasting Match accurately on polarized profiles and refuses to force Contrasting on flat balanced profiles', () => {
    const p01 = getProfileByCode('P01')
    const resP01 = generateCharacterMirrorMatches(p01.scoring)
    expect(resP01.matchesByCategory.movies.contrasting).not.toBeNull()
    expect(resP01.matchesByCategory.superheroes.contrasting).not.toBeNull()

    const flatScores = makeScoreMap(55)
    const resFlat = generateCharacterMirrorMatches(flatScores)
    for (const cat of CHARACTER_CATEGORIES) {
      const contrast = resFlat.matchesByCategory[cat].contrasting
      if (contrast) {
        expect(contrast.alignmentIndex).toBeLessThanOrEqual(62)
      }
    }
  })

  it('9. maps qualitative similarity labels deterministically across documented boundaries without claiming statistical precision', () => {
    expect(classifySimilarityLabel(84)).toBe('Strong resemblance')
    expect(classifySimilarityLabel(78)).toBe('Strong resemblance')
    expect(classifySimilarityLabel(70)).toBe('Noticeable resemblance')
    expect(classifySimilarityLabel(64)).toBe('Noticeable resemblance')
    expect(classifySimilarityLabel(55)).toBe('Partial resemblance')
    expect(classifySimilarityLabel(48)).toBe('Partial resemblance')
    expect(classifySimilarityLabel(47)).toBe('Interesting contrast')
  })

  it('10. produces meaningfully distinct matches across opposite user profiles (P01 analytical introvert vs P02 expressive extrovert)', () => {
    const p01 = getProfileByCode('P01')
    const p02 = getProfileByCode('P02')

    const res1 = generateCharacterMirrorMatches(p01.scoring)
    const res2 = generateCharacterMirrorMatches(p02.scoring)

    expect(res1.matchesByCategory.movies.primary?.character.id).not.toBe(
      res2.matchesByCategory.movies.primary?.character.id,
    )
    expect(res1.matchesByCategory.superheroes.primary?.character.id).not.toBe(
      res2.matchesByCategory.superheroes.primary?.character.id,
    )
    expect(res1.matchesByCategory.mythology.primary?.character.id).not.toBe(
      res2.matchesByCategory.mythology.primary?.character.id,
    )
  })

  it('11. never mutates original AssessmentScoringResult when applying optional scenario refinements', () => {
    const p03 = getProfileByCode('P03')
    const snapshotBefore = JSON.stringify(p03.scoring)

    const allScenarioChoices: Record<string, string> = {}
    for (const sc of CHARACTER_MIRROR_SCENARIOS) {
      allScenarioChoices[sc.id] = sc.choices[1].id
    }

    const baseScores: Record<DimensionId, number> = {} as Record<DimensionId, number>
    for (const d of DIMENSIONS) {
      baseScores[d.id] = p03.scoring.dimensions[d.id].score
    }
    const baseSnapshot = { ...baseScores }

    const refined = applyCharacterMirrorRefinement(baseScores, allScenarioChoices)
    expect(refined.isRefined).toBe(true)
    expect(refined.answeredCount).toBe(CHARACTER_MIRROR_SCENARIOS.length)
    expect(baseScores).toEqual(baseSnapshot)

    const fullRun = generateCharacterMirrorMatches(p03.scoring, allScenarioChoices)
    expect(fullRun.isRefined).toBe(true)
    expect(JSON.stringify(p03.scoring)).toBe(snapshotBefore)
  })

  it('12. gracefully handles an empty character database with clear non-matching messages', () => {
    const p05 = getProfileByCode('P05')
    const res = generateCharacterMirrorMatches(p05.scoring, {}, [])
    for (const cat of CHARACTER_CATEGORIES) {
      expect(res.matchesByCategory[cat].primary).toBeNull()
      expect(res.matchesByCategory[cat].secondary).toBeNull()
      expect(res.matchesByCategory[cat].contrasting).toBeNull()
      expect(res.matchesByCategory[cat].noMatchReason).toContain('No character profiles')
    }
  })

  it('13. formats Hindu Mythology whyThisCharacter explanations strictly with literary and philosophical framing', () => {
    const p04 = getProfileByCode('P04')
    const res = generateCharacterMirrorMatches(p04.scoring)
    const mythPrimary = res.matchesByCategory.mythology.primary!
    expect(mythPrimary.whyThisCharacter.toLowerCase()).toContain('literary')
    expect(mythPrimary.character.sourceNotes.length).toBeGreaterThan(15)
  })

  it('14. supports search, category, universe/tradition, recommended-only filtering, alignment/alphabetical sorting, and detail resolution cleanly', () => {
    const p01 = getProfileByCode('P01')
    const userScores = extractScoreMap(p01.scoring)
    const mirror = generateCharacterMirrorMatches(p01.scoring)
    const summary = computeLibraryAlignmentSummary(userScores, ALL_CHARACTERS, mirror.matchesByCategory)

    // Search across expanded fields (name, universe, value)
    const tel = filterAndSortCharacters(ALL_CHARACTERS, {
      searchQuery: 'Telugu',
      category: 'movies',
      universeOrRegion: 'all',
      recommendedOnly: false,
      sortBy: 'curated',
    })
    expect(tel.length).toBeGreaterThanOrEqual(6)
    expect(tel.some((c) => c.id === 'mov_sita_mahalakshmi')).toBe(true)
    expect(tel.some((c) => c.id === 'mov_komaram_bheem')).toBe(true)

    // Universe / franchise filtering
    const dcChars = filterAndSortCharacters(ALL_CHARACTERS, {
      searchQuery: '',
      category: 'superheroes',
      universeOrRegion: 'DC',
      recommendedOnly: false,
      sortBy: 'az',
    })
    expect(dcChars.length).toBeGreaterThanOrEqual(8)
    for (let i = 1; i < dcChars.length; i++) {
      expect(dcChars[i - 1].name.localeCompare(dcChars[i].name)).toBeLessThanOrEqual(0)
    }

    // Recommended-only toggle and alignment sort
    const recommended = filterAndSortCharacters(ALL_CHARACTERS, {
      searchQuery: '',
      category: 'all',
      universeOrRegion: 'all',
      recommendedOnly: true,
      recommendedIds: summary.recommendedIds,
      alignmentById: summary.alignmentById,
      sortBy: 'alignment',
    })
    expect(recommended.length).toBeGreaterThanOrEqual(6)
    expect(recommended.length).toBeLessThanOrEqual(18)
    for (let i = 1; i < recommended.length; i++) {
      expect(summary.alignmentById.get(recommended[i - 1].id)!).toBeGreaterThanOrEqual(
        summary.alignmentById.get(recommended[i].id)!,
      )
    }

    // Grouping order and dynamic detail resolution for any non-primary library character
    const groups = groupCharactersByCategory(ALL_CHARACTERS)
    expect(groups.map((g) => g.category)).toEqual(['movies', 'superheroes', 'mythology'])
    const anyExpanded = ALL_CHARACTERS.find((c) => c.id === 'myt_sahadeva')!
    const detail = resolveCharacterDetailReport(anyExpanded, true, new Map(), summary.scoredById)
    expect(detail).not.toBeNull()
    expect(detail!.whyThisCharacter.toLowerCase()).toContain('literary')
  })
})
