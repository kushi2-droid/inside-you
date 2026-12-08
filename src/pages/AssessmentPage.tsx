import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Grid,
  Keyboard,
  RotateCcw,
  Sparkles,
} from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { ConfirmModal } from '../components/ConfirmModal.tsx'
import { useAssessment } from '../context/useAssessment.ts'
import { ASSESSMENT_QUESTIONS } from '../data/questions.ts'
import type { QuestionFormat } from '../types/assessment.ts'
import { QUICK_TRANSITION } from '../utils/motion.ts'
import { navigateTo } from '../utils/router.ts'

const FORMAT_LABELS: Record<QuestionFormat, string> = {
  agreement: 'Statement Reflection',
  situational: 'Everyday Scenario',
  reflection: 'Habit Reflection',
}

export function AssessmentPage() {
  const {
    answers,
    currentIndex,
    answeredCount,
    totalQuestions,
    scoring,
    selectAnswer,
    setCurrentIndex,
    restartAssessment,
  } = useAssessment()

  const [navigatorOpen, setNavigatorOpen] = useState(false)
  const [unansweredOnly, setUnansweredOnly] = useState(false)
  const [confirmResetOpen, setConfirmResetOpen] = useState(false)
  const [incompleteNotice, setIncompleteNotice] = useState<string | null>(null)

  const question = ASSESSMENT_QUESTIONS[currentIndex] ?? ASSESSMENT_QUESTIONS[0]
  const selectedChoiceId = answers[question.id]
  const progressPercent = Math.round((answeredCount / totalQuestions) * 100)
  const isLastQuestion = currentIndex === totalQuestions - 1

  const handleChoose = useCallback(
    (choiceId: string) => {
      selectAnswer(question.id, choiceId)
      setIncompleteNotice(null)
    },
    [question.id, selectAnswer],
  )

  const handlePrevious = useCallback(() => {
    setIncompleteNotice(null)
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }, [currentIndex, setCurrentIndex])

  const handleNext = useCallback(() => {
    setIncompleteNotice(null)
    if (!isLastQuestion) {
      setCurrentIndex(currentIndex + 1)
      return
    }

    if (scoring.completeness.isFullyComplete) {
      navigateTo('analyzing')
      return
    }

    const missingOrders = scoring.completeness.missingQuestionOrders
    const firstMissingOrder = missingOrders[0]
    if (typeof firstMissingOrder === 'number') {
      setIncompleteNotice(
        `${missingOrders.length} prompt${missingOrders.length === 1 ? '' : 's'} remaining (earliest: Prompt ${firstMissingOrder}). Complete all 50 prompts so your dossier reflects full patterns.`,
      )
    }
  }, [currentIndex, isLastQuestion, scoring.completeness, setCurrentIndex])

  useEffect(() => {
    if (confirmResetOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      ) {
        return
      }
      if (event.metaKey || event.ctrlKey || event.altKey) return

      const key = event.key.toLowerCase()
      const numericIndex = ['1', '2', '3', '4', '5'].indexOf(key)
      const alphaIndex = ['a', 'b', 'c', 'd', 'e'].indexOf(key)
      const choiceIndex = numericIndex >= 0 ? numericIndex : alphaIndex

      if (choiceIndex >= 0 && choiceIndex < question.choices.length) {
        event.preventDefault()
        handleChoose(question.choices[choiceIndex].id)
        return
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault()
        handleNext()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        handlePrevious()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [confirmResetOpen, question.choices, handleChoose, handleNext, handlePrevious])

  const jumpToFirstMissing = () => {
    const firstMissingOrder = scoring.completeness.missingQuestionOrders[0]
    if (typeof firstMissingOrder === 'number') {
      setIncompleteNotice(null)
      setCurrentIndex(firstMissingOrder - 1)
    }
  }

  const handleConfirmReset = () => {
    restartAssessment()
    setIncompleteNotice(null)
    setNavigatorOpen(false)
    setConfirmResetOpen(false)
  }

  const navigatorQuestions = unansweredOnly
    ? ASSESSMENT_QUESTIONS.filter((item) => !answers[item.id])
    : ASSESSMENT_QUESTIONS

  return (
    <div className="ambient-backdrop min-h-[calc(100vh-140px)]">
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-14">
        {/* Progress Header */}
        <div className="mb-7 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
            <div className="flex items-center gap-2.5">
              <span className="font-mono-num font-semibold text-[var(--text-primary)]">
                Prompt {String(question.order).padStart(2, '0')} / {totalQuestions}
              </span>
              <span className="text-[var(--text-muted)]">&bull;</span>
              <span className="font-mono-num text-[var(--accent-primary)]">
                {answeredCount} answered ({progressPercent}%)
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setNavigatorOpen((prev) => !prev)}
                className="btn-luxury-secondary inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium"
              >
                <Grid className="h-3.5 w-3.5" />
                {navigatorOpen ? 'Close Index' : 'Index / Review'}
              </button>
              <button
                type="button"
                onClick={() => setConfirmResetOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--tone-danger)] hover:text-[var(--tone-danger)]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Restart
              </button>
            </div>
          </div>

          <div
            className="h-1 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]"
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Assessment completion progress"
          >
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)]"
              initial={false}
              animate={{ width: `${progressPercent}%` }}
              transition={QUICK_TRANSITION}
            />
          </div>
        </div>

        {/* Collapsible Prompt Index */}
        <AnimatePresence>
          {navigatorOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={QUICK_TRANSITION}
              className="mb-6 overflow-hidden"
            >
              <div className="editorial-surface rounded-3xl p-4 sm:p-6">
                <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
                  <span>Select any prompt number to review or revise your choice</span>
                  <button
                    type="button"
                    onClick={() => setUnansweredOnly((prev) => !prev)}
                    className={`rounded-full border px-3 py-1 text-[11px] font-medium transition ${
                      unansweredOnly
                        ? 'border-[var(--border-accent)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {unansweredOnly
                      ? `Unanswered Only (${totalQuestions - answeredCount})`
                      : 'Filter Unanswered'}
                  </button>
                </div>

                {navigatorQuestions.length === 0 ? (
                  <p className="py-2 text-xs text-[var(--accent-secondary)]">
                    All 50 prompts are complete. Switch off “Filter Unanswered” to inspect or refine
                    any choice.
                  </p>
                ) : (
                  <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
                    {navigatorQuestions.map((item) => {
                      const idx = item.order - 1
                      const isAnswered = Boolean(answers[item.id])
                      const isCurrent = idx === currentIndex
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setCurrentIndex(idx)
                            setIncompleteNotice(null)
                          }}
                          aria-label={`Go to question ${item.order}${isAnswered ? ' (answered)' : ' (unanswered)'}`}
                          className={`font-mono-num flex h-9 items-center justify-center rounded-xl text-xs font-medium transition ${
                            isCurrent
                              ? 'btn-luxury-primary'
                              : isAnswered
                                ? 'border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] text-[var(--text-primary)] hover:opacity-90'
                                : 'border border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {item.order}
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Focused Single-Question Sanctuary Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={question.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={QUICK_TRANSITION}
            className="editorial-surface rounded-[2rem] border border-[var(--border-subtle)] p-6 sm:p-11"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] px-3 py-1 text-[11px] font-semibold tracking-wide text-[var(--accent-primary)]">
                {FORMAT_LABELS[question.format]}
              </span>
              {question.context && (
                <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3 py-1 text-[11px] text-[var(--text-muted)]">
                  {question.context}
                </span>
              )}
            </div>

            <h1 className="font-display mt-6 text-2xl font-semibold leading-[1.3] text-[var(--text-primary)] sm:text-[1.85rem]">
              {question.text}
            </h1>

            <div
              className="mt-8 space-y-3"
              role="radiogroup"
              aria-label={`Answer options for question ${question.order}`}
            >
              {question.choices.map((choice, idx) => {
                const isSelected = selectedChoiceId === choice.id
                const letter = String.fromCharCode(65 + idx)
                return (
                  <button
                    key={choice.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => handleChoose(choice.id)}
                    className={`group flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition duration-200 sm:px-5 sm:py-4.5 ${
                      isSelected
                        ? 'border-[var(--border-accent)] bg-[var(--accent-primary-soft)] shadow-sm'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-inset)] hover:border-[var(--border-accent)] hover:bg-[var(--bg-card-hover)]'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold transition ${
                        isSelected
                          ? 'btn-luxury-primary border-transparent'
                          : 'border-[var(--border-subtle)] text-[var(--text-muted)] group-hover:border-[var(--border-accent)] group-hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {isSelected ? <Check className="h-3.5 w-3.5" /> : letter}
                    </span>
                    <span className="flex-1 text-sm leading-relaxed text-[var(--text-primary)] sm:text-[15px]">
                      {choice.label}
                    </span>
                  </button>
                )
              })}
            </div>

            {incompleteNotice && (
              <div className="mt-6 flex flex-col justify-between gap-3 rounded-2xl border border-[var(--tone-caution)]/45 bg-[var(--tone-caution-soft)] p-4 text-xs sm:flex-row sm:items-center">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--tone-caution)]" />
                  <span className="leading-relaxed text-[var(--text-primary)]">
                    {incompleteNotice}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={jumpToFirstMissing}
                  className="btn-luxury-primary shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold"
                >
                  Jump to missing
                </button>
              </div>
            )}

            {/* Navigation Footer */}
            <div className="mt-9 flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-6">
              <button
                type="button"
                onClick={handlePrevious}
                disabled={currentIndex === 0}
                className="btn-luxury-secondary inline-flex items-center gap-2 rounded-full px-4.5 py-2.5 text-xs font-semibold tracking-wide disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
              >
                <ArrowLeft className="h-4 w-4" />
                Previous
              </button>

              <div className="hidden items-center gap-1.5 text-[11px] text-[var(--text-muted)] sm:flex">
                <Keyboard className="h-3.5 w-3.5" />
                <span>Keys 1–{question.choices.length} select &bull; &larr;/&rarr; navigate</span>
              </div>

              {isLastQuestion ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="btn-luxury-primary inline-flex items-center gap-2 rounded-full px-5.5 py-2.5 text-xs font-semibold tracking-wide sm:text-sm"
                >
                  <Sparkles className="h-4 w-4" />
                  Prepare Dossier
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNext}
                  className={`inline-flex items-center gap-2 rounded-full px-5.5 py-2.5 text-xs font-semibold tracking-wide transition sm:text-sm ${
                    selectedChoiceId ? 'btn-luxury-primary' : 'btn-luxury-secondary'
                  }`}
                >
                  Continue
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <ConfirmModal
        open={confirmResetOpen}
        title="Reset assessment progress?"
        description={`You currently have ${answeredCount} of ${totalQuestions} responses saved. Resetting clears every answer and returns to Question 1.`}
        confirmLabel="Reset assessment"
        destructive
        onConfirm={handleConfirmReset}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </div>
  )
}
