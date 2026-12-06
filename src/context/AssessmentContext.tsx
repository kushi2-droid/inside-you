import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { ASSESSMENT_QUESTIONS } from '../data/questions.ts'
import { calculateAssessmentScores } from '../engine/scoring.ts'
import {
  DIMENSION_IDS,
  type AssessmentScoringResult,
  type DimensionId,
  type ModuleLimit,
  type PersonalizedProfileReport,
  type SavedAssessmentState,
  type SavedReportSnapshot,
} from '../types/assessment.ts'
import {
  clearAllLocalData,
  clearAssessmentProgress,
  clearCharacterMirrorData,
  deleteReportSnapshot,
  loadAssessmentProgress,
  loadCharacterMirrorState,
  loadOtherPerspectiveAnswers,
  loadOtherPerspectiveLimit,
  loadReflectionJournal,
  loadSavedSnapshots,
  loadThemePreference,
  saveAssessmentProgress,
  saveCharacterMirrorState,
  saveOtherPerspectiveAnswers,
  saveOtherPerspectiveLimit,
  saveReflectionJournal,
  saveReportSnapshot,
  saveThemePreference,
  type CharacterMirrorLocalState,
  type ReflectionJournalData,
  type ThemeMode,
} from '../utils/storage.ts'
import { AssessmentContext, type AssessmentContextValue } from './useAssessment.ts'

function createFreshState(): SavedAssessmentState {
  const now = new Date().toISOString()
  return {
    version: 1,
    answers: {},
    currentIndex: 0,
    startedAt: now,
    updatedAt: now,
  }
}

export function AssessmentProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<SavedAssessmentState>(() => {
    const existing = loadAssessmentProgress()
    if (!existing) return createFreshState()
    return {
      ...existing,
      currentIndex: Math.min(ASSESSMENT_QUESTIONS.length - 1, Math.max(0, existing.currentIndex)),
    }
  })

  const [savedSnapshots, setSavedSnapshots] = useState<SavedReportSnapshot[]>(() =>
    loadSavedSnapshots(),
  )
  const [journal, setJournal] = useState<ReflectionJournalData>(() => loadReflectionJournal())
  const [otherPerspectiveAnswers, setOtherPerspectiveAnswers] = useState<Record<string, string>>(
    () => loadOtherPerspectiveAnswers(),
  )
  const [otherPerspectiveLimit, setOtherPerspectiveLimitState] = useState<ModuleLimit>(() =>
    loadOtherPerspectiveLimit(),
  )
  const [characterMirrorState, setCharacterMirrorState] = useState<CharacterMirrorLocalState>(() =>
    loadCharacterMirrorState(),
  )
  const [theme, setTheme] = useState<ThemeMode>(() => loadThemePreference())

  useEffect(() => {
    const root = document.documentElement
    root.classList.remove('dark', 'light')
    root.classList.add(theme)
    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#080b12' : '#f5f6fa')
    }
    saveThemePreference(theme)
  }, [theme])

  const persistState = useCallback((next: SavedAssessmentState) => {
    saveAssessmentProgress(next)
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }, [])

  const selectAnswer = useCallback(
    (questionId: string, choiceId: string) => {
      setState((prev) => {
        const next: SavedAssessmentState = {
          ...prev,
          answers: { ...prev.answers, [questionId]: choiceId },
          updatedAt: new Date().toISOString(),
        }
        persistState(next)
        return next
      })
    },
    [persistState],
  )

  const setCurrentIndex = useCallback(
    (index: number) => {
      const bounded = Math.min(ASSESSMENT_QUESTIONS.length - 1, Math.max(0, index))
      setState((prev) => {
        if (prev.currentIndex === bounded) return prev
        const next: SavedAssessmentState = {
          ...prev,
          currentIndex: bounded,
          updatedAt: new Date().toISOString(),
        }
        persistState(next)
        return next
      })
    },
    [persistState],
  )

  const markCompleted = useCallback(() => {
    setState((prev) => {
      const now = new Date().toISOString()
      const next: SavedAssessmentState = {
        ...prev,
        completedAt: prev.completedAt ?? now,
        updatedAt: now,
      }
      persistState(next)
      return next
    })
  }, [persistState])

  const restartAssessment = useCallback(() => {
    clearAssessmentProgress()
    setState(createFreshState())
  }, [])

  const clearEverything = useCallback(() => {
    clearAllLocalData()
    setState(createFreshState())
    setSavedSnapshots([])
    setJournal({ notes: {}, activeFocusTitles: [], updatedAt: new Date().toISOString() })
    setOtherPerspectiveAnswers({})
    setOtherPerspectiveLimitState(10)
    setCharacterMirrorState({
      selectedCategory: 'movies',
      scenarioAnswers: {},
      updatedAt: new Date().toISOString(),
    })
  }, [])

  const setCharacterMirrorCategory = useCallback(
    (category: CharacterMirrorLocalState['selectedCategory']) => {
      setCharacterMirrorState((prev) => {
        const next: CharacterMirrorLocalState = {
          ...prev,
          selectedCategory: category,
          updatedAt: new Date().toISOString(),
        }
        saveCharacterMirrorState(next)
        return next
      })
    },
    [],
  )

  const selectCharacterMirrorScenario = useCallback((scenarioId: string, choiceId: string) => {
    setCharacterMirrorState((prev) => {
      const next: CharacterMirrorLocalState = {
        ...prev,
        scenarioAnswers: { ...prev.scenarioAnswers, [scenarioId]: choiceId },
        updatedAt: new Date().toISOString(),
      }
      saveCharacterMirrorState(next)
      return next
    })
  }, [])

  const clearCharacterMirrorScenarios = useCallback(() => {
    setCharacterMirrorState((prev) => {
      const next: CharacterMirrorLocalState = {
        ...prev,
        scenarioAnswers: {},
        updatedAt: new Date().toISOString(),
      }
      saveCharacterMirrorState(next)
      return next
    })
  }, [])

  const resetCharacterMirror = useCallback(() => {
    clearCharacterMirrorData()
    setCharacterMirrorState({
      selectedCategory: 'movies',
      scenarioAnswers: {},
      updatedAt: new Date().toISOString(),
    })
  }, [])

  const selectOtherPerspectiveAnswer = useCallback((questionId: string, choiceId: string) => {
    setOtherPerspectiveAnswers((prev) => {
      const next = { ...prev, [questionId]: choiceId }
      saveOtherPerspectiveAnswers(next)
      return next
    })
  }, [])

  const setOtherPerspectiveLimit = useCallback((limit: ModuleLimit) => {
    setOtherPerspectiveLimitState(limit)
    saveOtherPerspectiveLimit(limit)
  }, [])

  const resetOtherPerspective = useCallback(() => {
    setOtherPerspectiveAnswers({})
    saveOtherPerspectiveAnswers({})
  }, [])

  const clearJournalNotes = useCallback(() => {
    setJournal((prev) => {
      const next: ReflectionJournalData = {
        ...prev,
        notes: {},
        updatedAt: new Date().toISOString(),
      }
      saveReflectionJournal(next)
      return next
    })
  }, [])

  const saveSnapshot = useCallback(
    (scoringResult: AssessmentScoringResult, report: PersonalizedProfileReport) => {
      const scores = {} as Record<DimensionId, number>
      for (const dimId of DIMENSION_IDS) {
        scores[dimId] = scoringResult.dimensions[dimId].score
      }
      const snapshot: SavedReportSnapshot = {
        id: `snap_${Date.now()}`,
        createdAt: new Date().toISOString(),
        archetypeTitle: report.archetypeTitle,
        scores,
        consistencyScore: scoringResult.consistency.score,
        completenessPercentage: scoringResult.completeness.percentage,
        answersCount: scoringResult.completeness.answeredCount,
      }
      const updated = saveReportSnapshot(snapshot)
      setSavedSnapshots(updated)
      return snapshot
    },
    [],
  )

  const removeSnapshot = useCallback((id: string) => {
    const updated = deleteReportSnapshot(id)
    setSavedSnapshots(updated)
  }, [])

  const updateJournalNote = useCallback((promptKey: string, note: string) => {
    setJournal((prev) => {
      const nextNotes = { ...prev.notes }
      if (note.trim() === '') {
        delete nextNotes[promptKey]
      } else {
        nextNotes[promptKey] = note
      }
      const next: ReflectionJournalData = {
        ...prev,
        notes: nextNotes,
        updatedAt: new Date().toISOString(),
      }
      saveReflectionJournal(next)
      return next
    })
  }, [])

  const toggleActiveFocus = useCallback((title: string) => {
    setJournal((prev) => {
      const exists = prev.activeFocusTitles.includes(title)
      const activeFocusTitles = exists
        ? prev.activeFocusTitles.filter((item) => item !== title)
        : [...prev.activeFocusTitles, title]
      const next: ReflectionJournalData = {
        ...prev,
        activeFocusTitles,
        updatedAt: new Date().toISOString(),
      }
      saveReflectionJournal(next)
      return next
    })
  }, [])

  const scoring = useMemo(() => calculateAssessmentScores(state.answers), [state.answers])
  const answeredCount = scoring.completeness.answeredCount
  const totalQuestions = ASSESSMENT_QUESTIONS.length
  const hasInProgressSession = answeredCount > 0 && answeredCount < totalQuestions

  const value = useMemo<AssessmentContextValue>(
    () => ({
      answers: state.answers,
      currentIndex: state.currentIndex,
      startedAt: state.startedAt,
      updatedAt: state.updatedAt,
      completedAt: state.completedAt,
      answeredCount,
      totalQuestions,
      hasInProgressSession,
      scoring,
      savedSnapshots,
      journal,
      otherPerspectiveAnswers,
      otherPerspectiveLimit,
      characterMirrorState,
      theme,
      toggleTheme,
      selectAnswer,
      selectOtherPerspectiveAnswer,
      setOtherPerspectiveLimit,
      resetOtherPerspective,
      setCharacterMirrorCategory,
      selectCharacterMirrorScenario,
      clearCharacterMirrorScenarios,
      resetCharacterMirror,
      setCurrentIndex,
      markCompleted,
      restartAssessment,
      clearEverything,
      saveSnapshot,
      removeSnapshot,
      updateJournalNote,
      clearJournalNotes,
      toggleActiveFocus,
    }),
    [
      state.answers,
      state.currentIndex,
      state.startedAt,
      state.updatedAt,
      state.completedAt,
      answeredCount,
      totalQuestions,
      hasInProgressSession,
      scoring,
      savedSnapshots,
      journal,
      otherPerspectiveAnswers,
      otherPerspectiveLimit,
      characterMirrorState,
      theme,
      toggleTheme,
      selectAnswer,
      selectOtherPerspectiveAnswer,
      setOtherPerspectiveLimit,
      resetOtherPerspective,
      setCharacterMirrorCategory,
      selectCharacterMirrorScenario,
      clearCharacterMirrorScenarios,
      resetCharacterMirror,
      setCurrentIndex,
      markCompleted,
      restartAssessment,
      clearEverything,
      saveSnapshot,
      removeSnapshot,
      updateJournalNote,
      clearJournalNotes,
      toggleActiveFocus,
    ],
  )

  return <AssessmentContext.Provider value={value}>{children}</AssessmentContext.Provider>
}
