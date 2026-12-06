import { DIMENSIONS_MAP } from '../data/dimensions.ts'
import type {
  AssessmentScoringResult,
  DimensionId,
  PersonalizedProfileReport,
} from '../types/assessment.ts'
import type { ReflectionJournalData } from '../utils/storage.ts'

const TOTAL_OTHER_PERSPECTIVE_PROMPTS = 20
const TOTAL_CHARACTER_MIRROR_SCENARIOS = 6

export interface ReflectionThemeMatch {
  id: string
  label: string
  summary: string
  matchedTerms: string[]
  relatedDimensionId: DimensionId
  relatedDimensionName: string
  matchCount: number
}

export interface ReflectionEntrySummary {
  promptId: string
  topic: string
  excerpt: string
  wordCount: number
}

export interface ReflectionUserProfile {
  hasWrittenReflections: boolean
  hasAnyWork: boolean
  writtenNoteCount: number
  totalWords: number
  writtenEntries: ReflectionEntrySummary[]
  detectedThemes: ReflectionThemeMatch[]
  profileTitle: string
  profileSubtitle: string
  profileNarrative: string
  reflectionHighlights: string[]
  methodologyNote: string
}

interface ThemeRule {
  id: string
  label: string
  titleNoun: string
  relatedDimensionId: DimensionId
  summary: string
  keywords: string[]
}

const THEME_RULES: ThemeRule[] = [
  {
    id: 'autonomy',
    label: 'Autonomy & Personal Boundaries',
    titleNoun: 'Autonomy',
    relatedDimensionId: 'interpersonal_tendencies',
    summary:
      'Your notes repeatedly circle back to protecting independent space, personal pacing, or clear boundaries.',
    keywords: [
      'alone',
      'solitude',
      'space',
      'boundary',
      'boundaries',
      'independent',
      'independence',
      'myself',
      'quiet',
      'private',
      'protect',
      'freedom',
      'choice',
      'say no',
    ],
  },
  {
    id: 'connection',
    label: 'Connection, Trust & Care',
    titleNoun: 'Connection',
    relatedDimensionId: 'social_orientation',
    summary:
      'Your reflections emphasize relationships, listening deeply, earning trust, or showing up for people who matter.',
    keywords: [
      'friend',
      'friends',
      'family',
      'people',
      'relationship',
      'relationships',
      'listen',
      'trust',
      'empathy',
      'team',
      'connect',
      'connection',
      'support',
      'help',
      'care',
      'partner',
      'loved',
    ],
  },
  {
    id: 'structure',
    label: 'Structure, Craft & Follow-Through',
    titleNoun: 'Clarity',
    relatedDimensionId: 'decision_making',
    summary:
      'You reflect actively on planning, systems, habits, discipline, or turning good intentions into repeatable follow-through.',
    keywords: [
      'plan',
      'planning',
      'focus',
      'system',
      'structure',
      'discipline',
      'habit',
      'habits',
      'organize',
      'consistency',
      'consistent',
      'goal',
      'goals',
      'work',
      'improve',
      'detail',
      'finish',
      'schedule',
    ],
  },
  {
    id: 'exploration',
    label: 'Curiosity, Change & Adaptability',
    titleNoun: 'Curiosity',
    relatedDimensionId: 'adaptability',
    summary:
      'Your notes highlight openness to new directions, experimenting with change, questioning assumptions, or learning freshly.',
    keywords: [
      'change',
      'adapt',
      'new',
      'learn',
      'curious',
      'curiosity',
      'explore',
      'experiment',
      'creative',
      'idea',
      'ideas',
      'spontaneous',
      'risk',
      'shift',
      'growth',
      'different',
    ],
  },
  {
    id: 'emotional_balance',
    label: 'Emotional Awareness & Grounded Calm',
    titleNoun: 'Composure',
    relatedDimensionId: 'emotional_patterns',
    summary:
      'You pause thoughtfully to name emotional triggers, stress patterns, vulnerability, or how you restore steadiness under strain.',
    keywords: [
      'feel',
      'feeling',
      'feelings',
      'emotion',
      'emotional',
      'stress',
      'calm',
      'anxious',
      'anxiety',
      'overwhelm',
      'pressure',
      'peace',
      'patient',
      'patience',
      'fear',
      'frustrated',
      'worry',
      'breathe',
    ],
  },
  {
    id: 'values_truth',
    label: 'Values, Meaning & Self-Honesty',
    titleNoun: 'Integrity',
    relatedDimensionId: 'self_perception',
    summary:
      'Your writing examines inner honesty, personal standards, purpose, or closing the gap between outward expectations and truth.',
    keywords: [
      'honest',
      'honesty',
      'truth',
      'value',
      'values',
      'purpose',
      'meaning',
      'authentic',
      'authenticity',
      'fair',
      'integrity',
      'real',
      'believe',
      'principle',
      'respect',
      'meaningful',
    ],
  },
]

function countWords(text: string): number {
  const cleaned = text.trim()
  if (!cleaned) return 0
  return cleaned.split(/\s+/).filter(Boolean).length
}

function makeExcerpt(text: string, maxLen = 140): string {
  const normalized = text.trim().replace(/\s+/g, ' ')
  if (normalized.length <= maxLen) return normalized
  return `${normalized.slice(0, maxLen - 1).trimEnd()}…`
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export interface BuildReflectionUserProfileInput {
  journal: ReflectionJournalData
  scoring?: AssessmentScoringResult
  report?: PersonalizedProfileReport | null
  answeredCount?: number
  otherPerspectiveCount?: number
  characterMirrorScenarioCount?: number
  savedSnapshotsCount?: number
}

/**
 * Builds a transparent, purely browser-local user profile synthesized from written private
 * reflections, weekly focus selections, and any completed assessment / module activity.
 */
export function buildReflectionUserProfile({
  journal,
  scoring,
  report,
  answeredCount = 0,
  otherPerspectiveCount = 0,
  characterMirrorScenarioCount = 0,
  savedSnapshotsCount = 0,
}: BuildReflectionUserProfileInput): ReflectionUserProfile {
  const promptTopics = new Map<string, string>()
  promptTopics.set('general_self_reflection', 'Personal Dashboard Reflection')
  if (report) {
    for (const p of report.reflectionRoomPrompts) {
      promptTopics.set(p.id, p.topic)
    }
  }

  const writtenEntries: ReflectionEntrySummary[] = []
  let totalWords = 0
  const combinedTexts: string[] = []

  for (const [promptId, rawText] of Object.entries(journal.notes)) {
    const trimmed = rawText.trim()
    if (!trimmed) continue
    const words = countWords(trimmed)
    totalWords += words
    combinedTexts.push(trimmed)
    writtenEntries.push({
      promptId,
      topic: promptTopics.get(promptId) ?? 'Reflection Prompt Note',
      excerpt: makeExcerpt(trimmed),
      wordCount: words,
    })
  }

  const combinedCorpus = combinedTexts.join(' ').toLowerCase()
  const detectedThemes: ReflectionThemeMatch[] = []

  if (combinedCorpus.length > 0) {
    for (const rule of THEME_RULES) {
      const matchedTerms: string[] = []
      let matchCount = 0
      for (const kw of rule.keywords) {
        const pattern = new RegExp(`\\b${escapeRegExp(kw)}\\b`, 'gi')
        const hits = combinedCorpus.match(pattern)
        if (hits && hits.length > 0) {
          matchedTerms.push(kw)
          matchCount += hits.length
        }
      }
      if (matchCount > 0) {
        detectedThemes.push({
          id: rule.id,
          label: rule.label,
          summary: rule.summary,
          matchedTerms: matchedTerms.slice(0, 6),
          relatedDimensionId: rule.relatedDimensionId,
          relatedDimensionName: DIMENSIONS_MAP[rule.relatedDimensionId].name,
          matchCount,
        })
      }
    }
    detectedThemes.sort((a, b) => {
      if (b.matchCount !== a.matchCount) return b.matchCount - a.matchCount
      return a.label.localeCompare(b.label)
    })
  }

  const writtenNoteCount = writtenEntries.length
  const hasWrittenReflections = writtenNoteCount > 0
  const hasCompletedAssessment = Boolean(scoring?.canGenerateReport)
  const hasAnyWork =
    hasWrittenReflections ||
    answeredCount > 0 ||
    otherPerspectiveCount > 0 ||
    characterMirrorScenarioCount > 0 ||
    savedSnapshotsCount > 0 ||
    journal.activeFocusTitles.length > 0

  const topTheme = detectedThemes[0]
  const secondTheme = detectedThemes[1]
  const topThemeRule = topTheme ? THEME_RULES.find((r) => r.id === topTheme.id) : undefined
  const secondThemeRule = secondTheme
    ? THEME_RULES.find((r) => r.id === secondTheme.id)
    : undefined

  let profileTitle = 'Awaiting Your Written Reflections'
  let profileSubtitle =
    'Write a reflection note below or inside the Reflection Room to generate a profile shaped by your own words.'

  if (hasWrittenReflections) {
    if (topThemeRule && secondThemeRule) {
      profileTitle = `Reflective Voice Centered on ${topThemeRule.titleNoun} & ${secondThemeRule.titleNoun}`
    } else if (topThemeRule) {
      profileTitle = `Self-Observer Exploring ${topThemeRule.titleNoun}`
    } else {
      profileTitle = 'Candid Personal Observer'
    }

    profileSubtitle = `Built locally from ${writtenNoteCount} written reflection${
      writtenNoteCount === 1 ? '' : 's'
    } (${totalWords} word${totalWords === 1 ? '' : 's'})${
      hasCompletedAssessment && report ? ` paired with your ${report.archetypeTitle} profile` : ''
    }.`
  } else if (hasCompletedAssessment && report) {
    profileTitle = `${report.archetypeTitle} — Ready for Personal Notes`
    profileSubtitle =
      'Your 50-question assessment is scored; add written reflections to layer personal voice themes onto your profile.'
  }

  const narrativeParts: string[] = []
  if (hasWrittenReflections) {
    if (detectedThemes.length > 0) {
      const themeNames = detectedThemes
        .slice(0, 3)
        .map((t) => `${t.label.toLowerCase()} (cues: ${t.matchedTerms.slice(0, 3).join(', ')})`)
        .join('; ')
      narrativeParts.push(
        `Across ${writtenNoteCount} private reflection${
          writtenNoteCount === 1 ? '' : 's'
        } (${totalWords} words), your own notes highlight recurring attention to ${themeNames}.`,
      )
    } else {
      narrativeParts.push(
        `You have recorded ${writtenNoteCount} private reflection${
          writtenNoteCount === 1 ? '' : 's'
        } (${totalWords} words) capturing personal context in your own everyday phrasing.`,
      )
    }

    if (journal.activeFocusTitles.length > 0) {
      narrativeParts.push(
        `You have actively pinned ${journal.activeFocusTitles.length} growth focus${
          journal.activeFocusTitles.length === 1 ? '' : 'es'
        } (${journal.activeFocusTitles.join(', ')}), showing deliberate follow-through.`,
      )
    }

    if (hasCompletedAssessment && scoring && report && scoring.orderedDimensions.length >= 2) {
      const first = scoring.orderedDimensions[0]
      const second = scoring.orderedDimensions[1]
      const strongest = DIMENSIONS_MAP[first.dimensionId].name.toLowerCase()
      const secondary = DIMENSIONS_MAP[second.dimensionId].name.toLowerCase()
      narrativeParts.push(
        `Alongside your ${report.archetypeTitle} assessment pattern—led by ${strongest} (${first.score}/100) and ${secondary} (${second.score}/100)—these written notes ground numerical scores in lived daily questions.`,
      )
    }
  } else if (hasCompletedAssessment && scoring && report) {
    narrativeParts.push(
      `Your scored assessment points toward ${report.archetypeTitle}, while no written reflection notes are saved yet. Adding even two short sentences in the Reflection Room or above turns this panel into a personalized synthesis of your own words and focus choices.`,
    )
  } else if (hasAnyWork) {
    narrativeParts.push(
      `You have started exploring (${answeredCount}/50 core prompts, ${otherPerspectiveCount}/${TOTAL_OTHER_PERSPECTIVE_PROMPTS} Other Perspective items, ${characterMirrorScenarioCount}/${TOTAL_CHARACTER_MIRROR_SCENARIOS} Character Mirror scenarios). Write a short reflection anytime below to generate your reflection-based user profile immediately.`,
    )
  } else {
    narrativeParts.push(
      'Everything in INSIDE YOU starts blank on your device. Jot a candid note about how you think, decide, or recharge—or begin the 50-question assessment—to watch your private browser-local profile come together.',
    )
  }

  const reflectionHighlights: string[] = []
  for (const theme of detectedThemes.slice(0, 3)) {
    reflectionHighlights.push(`${theme.label}: ${theme.summary}`)
  }
  if (journal.activeFocusTitles.length > 0) {
    reflectionHighlights.push(
      `Pinned personal focus themes: ${journal.activeFocusTitles.join(' · ')}`,
    )
  }
  if (writtenEntries.length > 0 && detectedThemes.length === 0) {
    reflectionHighlights.push(
      `Your notes use idiomatic personal language—keep adding specific situations to surface recurring reflection themes.`,
    )
  }
  if (reflectionHighlights.length === 0) {
    reflectionHighlights.push(
      'Tip: Write 1–2 sentences naming a recent choice, stress pattern, or boundary—your profile themes update live locally.',
    )
  }

  return {
    hasWrittenReflections,
    hasAnyWork,
    writtenNoteCount,
    totalWords,
    writtenEntries,
    detectedThemes,
    profileTitle,
    profileSubtitle,
    profileNarrative: narrativeParts.join(' '),
    reflectionHighlights,
    methodologyNote:
      'Generated 100% inside your browser using deterministic theme grouping over your own written notes and saved preferences. Nothing leaves this device.',
  }
}
