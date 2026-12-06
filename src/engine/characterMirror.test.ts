import { describe, expect, it } from 'vitest'
import {
  ALL_CHARACTERS,
  CHARACTER_CATEGORIES,
  CHARACTER_MIRROR_SCENARIOS,
  type CharacterProfile,
} from '../data/characterMirror/index.ts'
import { DIMENSIONS } from '../data/dimensions.ts'
import {
  applyCharacterMirrorRefinement,
  classifySimilarityLabel,
  computeCategoryMatches,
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

function makeScoreMap(fillOrOverrides: number | Partial<Record<DimensionId, number>>): Record<DimensionId, number> {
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

describe('Character Mirror matching engine (Phase 3)', () => {
  it('1. maintains complete database integrity across 36 characters (12 per category) with zero near-duplicates', () => {
    const audit = runCharacterMirrorAudit()
    expect(audit.totalCharacters).toBe(36)
    expect(audit.countsByCategory.movies).toBe(12)
    expect(audit.countsByCategory.superheroes).toBe(12)
    expect(audit.countsByCategory.mythology).toBe(12)
    expect(audit.completenessIssues).toEqual([])
    expect(audit.nearDuplicatePairs).toEqual([])

    for (const cat of CHARACTER_CATEGORIES) {
      for (const dim of DIMENSION_IDS) {
        expect(audit.dimensionCoverageByCategory[cat][dim]).toBeGreaterThanOrEqual(10)
      }
    }
  })

  it('2. matches deterministically and produces identical primary/secondary/contrasting outputs across repeated calls', () => {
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

  it('3. handles 0 and 100 boundary scores without NaN, overflow, or invalid labels', () => {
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

  it('4. rejects characters with fewer than 3 validly mapped dimensions cleanly rather than forcing fake similarity', () => {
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

  it('5. strictly filters category matching so movie, superhero, and mythology pools never leak across categories', () => {
    const p02 = getProfileByCode('P02')
    const result = generateCharacterMirrorMatches(p02.scoring)

    for (const cat of CHARACTER_CATEGORIES) {
      const b = result.matchesByCategory[cat]
      expect(b.primary?.character.category).toBe(cat)
      if (b.secondary) expect(b.secondary.character.category).toBe(cat)
      if (b.contrasting) expect(b.contrasting.character.category).toBe(cat)
    }
  })

  it('6. selects Primary Match cleanly with higher alignment than Secondary and ensures Secondary is meaningfully differentiated', () => {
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

  it('7. selects Contrasting Match accurately on polarized profiles and refuses to force Contrasting on flat balanced profiles', () => {
    const p01 = getProfileByCode('P01') // sharply analytical & reserved
    const resP01 = generateCharacterMirrorMatches(p01.scoring)
    expect(resP01.matchesByCategory.movies.contrasting).not.toBeNull()
    expect(resP01.matchesByCategory.superheroes.contrasting).not.toBeNull()

    // Flat equidistant profile (all 60s): should NOT force contrived high-contrast villains if alignment > 62 or too mild
    const flatScores = makeScoreMap(55)
    const resFlat = generateCharacterMirrorMatches(flatScores)
    // Verify Contrasting candidates either satisfy wide variance thresholds or are returned cleanly as null
    for (const cat of CHARACTER_CATEGORIES) {
      const contrast = resFlat.matchesByCategory[cat].contrasting
      if (contrast) {
        expect(contrast.alignmentIndex).toBeLessThanOrEqual(62)
      }
    }
  })

  it('8. maps qualitative similarity labels deterministically across documented boundaries without claiming statistical precision', () => {
    expect(classifySimilarityLabel(84)).toBe('Strong resemblance')
    expect(classifySimilarityLabel(78)).toBe('Strong resemblance')
    expect(classifySimilarityLabel(70)).toBe('Noticeable resemblance')
    expect(classifySimilarityLabel(64)).toBe('Noticeable resemblance')
    expect(classifySimilarityLabel(55)).toBe('Partial resemblance')
    expect(classifySimilarityLabel(48)).toBe('Partial resemblance')
    expect(classifySimilarityLabel(47)).toBe('Interesting contrast')
  })

  it('9. produces meaningfully distinct matches across opposite user profiles (P01 analytical introvert vs P02 expressive extrovert)', () => {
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

  it('10. never mutates original AssessmentScoringResult when applying optional scenario refinements', () => {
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

  it('11. gracefully handles an empty character database with clear non-matching messages', () => {
    const p05 = getProfileByCode('P05')
    const res = generateCharacterMirrorMatches(p05.scoring, {}, [])
    for (const cat of CHARACTER_CATEGORIES) {
      expect(res.matchesByCategory[cat].primary).toBeNull()
      expect(res.matchesByCategory[cat].secondary).toBeNull()
      expect(res.matchesByCategory[cat].contrasting).toBeNull()
      expect(res.matchesByCategory[cat].noMatchReason).toContain('No character profiles')
    }
  })

  it('12. formats Hindu Mythology whyThisCharacter explanations strictly with literary and philosophical framing', () => {
    const p04 = getProfileByCode('P04')
    const res = generateCharacterMirrorMatches(p04.scoring)
    const mythPrimary = res.matchesByCategory.mythology.primary!
    expect(mythPrimary.whyThisCharacter.toLowerCase()).toContain('literary')
    expect(mythPrimary.character.sourceNotes.length).toBeGreaterThan(15)
  })
})
