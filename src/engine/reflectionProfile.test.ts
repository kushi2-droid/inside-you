import { describe, expect, it } from 'vitest'
import { generatePersonalizedReport } from './interpretation.ts'
import { buildReflectionUserProfile } from './reflectionProfile.ts'
import { runAllSyntheticProfiles } from './syntheticLab.ts'

describe('Reflection User Profile Engine', () => {
  it('handles empty reflections and zero work honestly without inventing themes', () => {
    const profile = buildReflectionUserProfile({
      journal: { notes: {}, activeFocusTitles: [], updatedAt: new Date().toISOString() },
      answeredCount: 0,
      otherPerspectiveCount: 0,
      characterMirrorScenarioCount: 0,
      savedSnapshotsCount: 0,
    })

    expect(profile.hasWrittenReflections).toBe(false)
    expect(profile.hasAnyWork).toBe(false)
    expect(profile.writtenNoteCount).toBe(0)
    expect(profile.totalWords).toBe(0)
    expect(profile.detectedThemes).toEqual([])
    expect(profile.profileTitle).toBe('Awaiting Your Written Reflections')
  })

  it('extracts transparent themes directly from written reflection notes and counts words accurately', () => {
    const profile = buildReflectionUserProfile({
      journal: {
        notes: {
          general_self_reflection:
            'I protect my quiet solitude and clear boundaries so I can plan my work calmly without overwhelm.',
          prompt_2:
            'Keeping honest trust with close friends while staying consistent on habits matters deeply to me.',
        },
        activeFocusTitles: ['Weekly Pause Check'],
        updatedAt: new Date().toISOString(),
      },
      answeredCount: 12,
    })

    expect(profile.hasWrittenReflections).toBe(true)
    expect(profile.hasAnyWork).toBe(true)
    expect(profile.writtenNoteCount).toBe(2)
    expect(profile.totalWords).toBeGreaterThan(25)
    expect(profile.writtenEntries).toHaveLength(2)

    const themeIds = profile.detectedThemes.map((t) => t.id)
    expect(themeIds).toContain('autonomy')
    expect(themeIds).toContain('structure')
    expect(themeIds).toContain('connection')
    expect(profile.profileTitle).not.toBe('Awaiting Your Written Reflections')
    expect(profile.reflectionHighlights.some((h) => h.includes('Weekly Pause Check'))).toBe(true)
  })

  it('integrates completed assessment scoring and report archetype without overriding reflection themes', () => {
    const p01 = runAllSyntheticProfiles().find((p) => p.spec.code === 'P01')!
    const report = generatePersonalizedReport(p01.scoring, p01.answers)
    const promptId = report.reflectionRoomPrompts[0].id

    const profile = buildReflectionUserProfile({
      journal: {
        notes: {
          [promptId]:
            'In messy projects I focus on structured plans and honest independent feedback rather than rushing.',
        },
        activeFocusTitles: [],
        updatedAt: new Date().toISOString(),
      },
      scoring: p01.scoring,
      report,
      answeredCount: 50,
    })

    expect(profile.hasWrittenReflections).toBe(true)
    expect(profile.profileSubtitle).toContain(report.archetypeTitle)
    expect(profile.writtenEntries[0].topic).toBe(report.reflectionRoomPrompts[0].topic)
    expect(profile.profileNarrative).toContain(report.archetypeTitle)
  })
})
