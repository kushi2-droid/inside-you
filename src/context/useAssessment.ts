import { createContext, useContext } from 'react'
import type {
  AssessmentScoringResult,
  ModuleLimit,
  PersonalizedProfileReport,
  SavedReportSnapshot,
} from '../types/assessment.ts'
import type {
  CharacterMirrorLocalState,
  ReflectionJournalData,
  ThemeMode,
} from '../utils/storage.ts'

export interface AssessmentContextValue {
  answers: Record<string, string>
  currentIndex: number
  startedAt: string
  updatedAt: string
  completedAt?: string
  answeredCount: number
  totalQuestions: number
  hasInProgressSession: boolean
  scoring: AssessmentScoringResult
  savedSnapshots: SavedReportSnapshot[]
  journal: ReflectionJournalData
  otherPerspectiveAnswers: Record<string, string>
  otherPerspectiveLimit: ModuleLimit
  characterMirrorState: CharacterMirrorLocalState
  theme: ThemeMode
  toggleTheme: () => void
  selectAnswer: (questionId: string, choiceId: string) => void
  selectOtherPerspectiveAnswer: (questionId: string, choiceId: string) => void
  setOtherPerspectiveLimit: (limit: ModuleLimit) => void
  resetOtherPerspective: () => void
  setCharacterMirrorCategory: (category: CharacterMirrorLocalState['selectedCategory']) => void
  selectCharacterMirrorScenario: (scenarioId: string, choiceId: string) => void
  clearCharacterMirrorScenarios: () => void
  resetCharacterMirror: () => void
  setCurrentIndex: (index: number) => void
  markCompleted: () => void
  restartAssessment: () => void
  clearEverything: () => void
  saveSnapshot: (
    scoring: AssessmentScoringResult,
    report: PersonalizedProfileReport,
  ) => SavedReportSnapshot
  removeSnapshot: (id: string) => void
  updateJournalNote: (promptKey: string, note: string) => void
  clearJournalNotes: () => void
  toggleActiveFocus: (title: string) => void
}

export const AssessmentContext = createContext<AssessmentContextValue | null>(null)

export function useAssessment(): AssessmentContextValue {
  const ctx = useContext(AssessmentContext)
  if (!ctx) {
    throw new Error('useAssessment must be used within AssessmentProvider')
  }
  return ctx
}
