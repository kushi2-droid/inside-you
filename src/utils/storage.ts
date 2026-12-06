import {
  DIMENSION_IDS,
  MODULE_LIMIT_OPTIONS,
  type DimensionId,
  type ModuleLimit,
  type SavedAssessmentState,
  type SavedReportSnapshot,
} from '../types/assessment.ts'

const PROGRESS_KEY = 'inside_you_assessment_v1'
const SNAPSHOTS_KEY = 'inside_you_saved_reports_v1'
const THEME_KEY = 'inside_you_theme_v1'
const JOURNAL_KEY = 'inside_you_reflection_journal_v1'
const OTHER_PERSPECTIVE_KEY = 'inside_you_other_perspective_v1'
const OTHER_PERSPECTIVE_LIMIT_KEY = 'inside_you_other_perspective_limit_v1'
const SIMULATOR_LIMIT_KEY = 'inside_you_simulator_limit_v1'
const CHARACTER_MIRROR_KEY = 'inside_you_character_mirror_v1'

export type ThemeMode = 'dark' | 'light'

export interface CharacterMirrorLocalState {
  selectedCategory: 'movies' | 'superheroes' | 'mythology'
  scenarioAnswers: Record<string, string>
  updatedAt: string
}

export interface ReflectionJournalData {
  notes: Record<string, string>
  activeFocusTitles: string[]
  updatedAt: string
}

function isValidRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function loadThemePreference(): ThemeMode {
  try {
    const raw = window.localStorage.getItem(THEME_KEY)
    if (raw === 'light' || raw === 'dark') return raw
  } catch {
    // Ignore storage access errors
  }
  return 'dark'
}

export function saveThemePreference(theme: ThemeMode): void {
  try {
    window.localStorage.setItem(THEME_KEY, theme)
  } catch {
    // Ignore storage access errors
  }
}

export function loadAssessmentProgress(): SavedAssessmentState | null {
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY)
    if (!raw) return null
    const parsed: unknown = JSON.parse(raw)
    if (!isValidRecord(parsed)) return null

    const answersRaw = parsed.answers
    const answers: Record<string, string> = {}
    if (isValidRecord(answersRaw)) {
      for (const [k, v] of Object.entries(answersRaw)) {
        if (typeof v === 'string') {
          answers[k] = v
        }
      }
    }

    const currentIndex =
      typeof parsed.currentIndex === 'number' && Number.isFinite(parsed.currentIndex)
        ? Math.max(0, Math.floor(parsed.currentIndex))
        : 0

    return {
      version: 1,
      answers,
      currentIndex,
      startedAt: typeof parsed.startedAt === 'string' ? parsed.startedAt : new Date().toISOString(),
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
      completedAt: typeof parsed.completedAt === 'string' ? parsed.completedAt : undefined,
    }
  } catch {
    return null
  }
}

export function saveAssessmentProgress(state: SavedAssessmentState): void {
  try {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(state))
  } catch {
    // Ignore quota/private-mode storage errors cleanly
  }
}

export function clearAssessmentProgress(): void {
  try {
    window.localStorage.removeItem(PROGRESS_KEY)
  } catch {
    // Ignore
  }
}

export function loadSavedSnapshots(): SavedReportSnapshot[] {
  try {
    const raw = window.localStorage.getItem(SNAPSHOTS_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []

    const valid: SavedReportSnapshot[] = []
    for (const item of parsed) {
      if (!isValidRecord(item)) continue
      if (
        typeof item.id !== 'string' ||
        typeof item.createdAt !== 'string' ||
        typeof item.archetypeTitle !== 'string' ||
        !isValidRecord(item.scores)
      ) {
        continue
      }

      const scores = {} as Record<DimensionId, number>
      let allDimsValid = true
      for (const dimId of DIMENSION_IDS) {
        const val = item.scores[dimId]
        if (typeof val !== 'number' || !Number.isFinite(val)) {
          allDimsValid = false
          break
        }
        scores[dimId] = Math.max(0, Math.min(100, Math.round(val)))
      }
      if (!allDimsValid) continue

      valid.push({
        id: item.id,
        createdAt: item.createdAt,
        archetypeTitle: item.archetypeTitle,
        scores,
        consistencyScore:
          typeof item.consistencyScore === 'number' ? item.consistencyScore : 0,
        completenessPercentage:
          typeof item.completenessPercentage === 'number' ? item.completenessPercentage : 100,
        answersCount: typeof item.answersCount === 'number' ? item.answersCount : 50,
      })
    }
    return valid
  } catch {
    return []
  }
}

export function saveReportSnapshot(snapshot: SavedReportSnapshot): SavedReportSnapshot[] {
  const existing = loadSavedSnapshots()
  const filtered = existing.filter((item) => item.id !== snapshot.id)
  const next = [snapshot, ...filtered].slice(0, 12)
  try {
    window.localStorage.setItem(SNAPSHOTS_KEY, JSON.stringify(next))
  } catch {
    // Ignore
  }
  return next
}

export function deleteReportSnapshot(id: string): SavedReportSnapshot[] {
  const existing = loadSavedSnapshots()
  const next = existing.filter((item) => item.id !== id)
  try {
    window.localStorage.setItem(SNAPSHOTS_KEY, JSON.stringify(next))
  } catch {
    // Ignore
  }
  return next
}

export function loadReflectionJournal(): ReflectionJournalData {
  try {
    const raw = window.localStorage.getItem(JOURNAL_KEY)
    if (!raw) {
      return { notes: {}, activeFocusTitles: [], updatedAt: new Date().toISOString() }
    }
    const parsed: unknown = JSON.parse(raw)
    if (!isValidRecord(parsed)) {
      return { notes: {}, activeFocusTitles: [], updatedAt: new Date().toISOString() }
    }

    const notes: Record<string, string> = {}
    if (isValidRecord(parsed.notes)) {
      for (const [key, val] of Object.entries(parsed.notes)) {
        if (typeof val === 'string') notes[key] = val
      }
    }

    const activeFocusTitles = Array.isArray(parsed.activeFocusTitles)
      ? parsed.activeFocusTitles.filter((item): item is string => typeof item === 'string')
      : []

    return {
      notes,
      activeFocusTitles,
      updatedAt:
        typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    }
  } catch {
    return { notes: {}, activeFocusTitles: [], updatedAt: new Date().toISOString() }
  }
}

export function saveReflectionJournal(journal: ReflectionJournalData): void {
  try {
    window.localStorage.setItem(JOURNAL_KEY, JSON.stringify(journal))
  } catch {
    // Ignore
  }
}

export function loadOtherPerspectiveAnswers(): Record<string, string> {
  try {
    const raw = window.localStorage.getItem(OTHER_PERSPECTIVE_KEY)
    if (!raw) return {}
    const parsed: unknown = JSON.parse(raw)
    if (!isValidRecord(parsed)) return {}
    const clean: Record<string, string> = {}
    for (const [key, val] of Object.entries(parsed)) {
      if (typeof val === 'string') clean[key] = val
    }
    return clean
  } catch {
    return {}
  }
}

export function saveOtherPerspectiveAnswers(answers: Record<string, string>): void {
  try {
    window.localStorage.setItem(OTHER_PERSPECTIVE_KEY, JSON.stringify(answers))
  } catch {
    // Ignore
  }
}

export function loadModuleLimit(storageKey: string, fallback: ModuleLimit = 10): ModuleLimit {
  try {
    const raw = window.localStorage.getItem(storageKey)
    if (!raw) return fallback
    const parsed = Number(raw)
    if ((MODULE_LIMIT_OPTIONS as readonly number[]).includes(parsed)) {
      return parsed as ModuleLimit
    }
  } catch {
    // Ignore
  }
  return fallback
}

export function saveModuleLimit(storageKey: string, limit: ModuleLimit): void {
  try {
    window.localStorage.setItem(storageKey, String(limit))
  } catch {
    // Ignore
  }
}

export function loadOtherPerspectiveLimit(): ModuleLimit {
  return loadModuleLimit(OTHER_PERSPECTIVE_LIMIT_KEY, 10)
}

export function saveOtherPerspectiveLimit(limit: ModuleLimit): void {
  saveModuleLimit(OTHER_PERSPECTIVE_LIMIT_KEY, limit)
}

export function loadSimulatorLimit(): ModuleLimit {
  return loadModuleLimit(SIMULATOR_LIMIT_KEY, 10)
}

export function saveSimulatorLimit(limit: ModuleLimit): void {
  saveModuleLimit(SIMULATOR_LIMIT_KEY, limit)
}

export function loadCharacterMirrorState(): CharacterMirrorLocalState {
  try {
    const raw = window.localStorage.getItem(CHARACTER_MIRROR_KEY)
    if (!raw) {
      return {
        selectedCategory: 'movies',
        scenarioAnswers: {},
        updatedAt: new Date().toISOString(),
      }
    }
    const parsed: unknown = JSON.parse(raw)
    if (!isValidRecord(parsed)) {
      return {
        selectedCategory: 'movies',
        scenarioAnswers: {},
        updatedAt: new Date().toISOString(),
      }
    }
    const cat =
      parsed.selectedCategory === 'movies' ||
      parsed.selectedCategory === 'superheroes' ||
      parsed.selectedCategory === 'mythology'
        ? parsed.selectedCategory
        : 'movies'
    const scenarioAnswers: Record<string, string> = {}
    if (isValidRecord(parsed.scenarioAnswers)) {
      for (const [key, val] of Object.entries(parsed.scenarioAnswers)) {
        if (typeof val === 'string') scenarioAnswers[key] = val
      }
    }
    return {
      selectedCategory: cat,
      scenarioAnswers,
      updatedAt:
        typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    }
  } catch {
    return {
      selectedCategory: 'movies',
      scenarioAnswers: {},
      updatedAt: new Date().toISOString(),
    }
  }
}

export function saveCharacterMirrorState(state: CharacterMirrorLocalState): void {
  try {
    window.localStorage.setItem(CHARACTER_MIRROR_KEY, JSON.stringify(state))
  } catch {
    // Ignore quota/private-mode storage errors
  }
}

export function clearCharacterMirrorData(): void {
  try {
    window.localStorage.removeItem(CHARACTER_MIRROR_KEY)
  } catch {
    // Ignore
  }
}

export function clearAllLocalData(): void {
  try {
    window.localStorage.removeItem(PROGRESS_KEY)
    window.localStorage.removeItem(SNAPSHOTS_KEY)
    window.localStorage.removeItem(JOURNAL_KEY)
    window.localStorage.removeItem(OTHER_PERSPECTIVE_KEY)
    window.localStorage.removeItem(OTHER_PERSPECTIVE_LIMIT_KEY)
    window.localStorage.removeItem(SIMULATOR_LIMIT_KEY)
    window.localStorage.removeItem(CHARACTER_MIRROR_KEY)
  } catch {
    // Ignore
  }
}
