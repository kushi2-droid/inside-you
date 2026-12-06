import { motion } from 'framer-motion'
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useAssessment } from '../context/useAssessment.ts'
import { navigateTo } from '../utils/router.ts'

const ANALYSIS_STEPS = [
  'Reviewing your 50 responses locally',
  'Calculating weighted personality dimensions',
  'Evaluating contextual consistency and patterns',
  'Preparing your personalized profile report',
]

export function AnalyzingPage() {
  const { scoring, totalQuestions, setCurrentIndex, markCompleted } = useAssessment()
  const [activeStep, setActiveStep] = useState(0)

  const canAnalyze = scoring.canGenerateReport

  useEffect(() => {
    if (!canAnalyze) return

    markCompleted()

    const timers = [
      setTimeout(() => setActiveStep(1), 450),
      setTimeout(() => setActiveStep(2), 1000),
      setTimeout(() => setActiveStep(3), 1550),
      setTimeout(() => navigateTo('results'), 2200),
    ]

    return () => {
      for (const timer of timers) {
        clearTimeout(timer)
      }
    }
  }, [canAnalyze, markCompleted])

  if (!canAnalyze) {
    const firstMissing = scoring.completeness.missingQuestionOrders[0] ?? 1
    return (
      <div className="ambient-backdrop">
        <div className="mx-auto max-w-xl px-4 py-16 sm:px-6">
          <div className="editorial-surface rounded-3xl p-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-400">
              <AlertCircle className="h-6 w-6" />
            </div>
            <h1 className="font-display mt-4 text-2xl font-bold text-[var(--text-primary)]">
              Assessment Incomplete
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              You have completed {scoring.completeness.answeredCount} of {totalQuestions} prompts.
              To prevent misleading results, INSIDE YOU requires all 50 responses before
              synthesizing your report.
            </p>
            <button
              type="button"
              onClick={() => {
                setCurrentIndex(firstMissing - 1)
                navigateTo('assessment')
              }}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-primary-strong)]"
            >
              Continue at Question {firstMissing}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="ambient-backdrop">
      <div className="mx-auto flex min-h-[75vh] max-w-xl items-center justify-center px-4 py-16 sm:px-6">
        <div className="editorial-surface w-full rounded-3xl p-8 sm:p-10">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
              <Loader2 className="h-5 w-5 animate-spin" />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-secondary)]">
                Local Synthesis
              </span>
              <h1 className="font-display text-xl font-bold text-[var(--text-primary)]">
                Organizing Your Patterns
              </h1>
            </div>
          </div>

          <p className="mt-4 text-sm text-[var(--text-secondary)]">
            Computing normalized dimension scores and combination-based interpretations directly in
            your browser.
          </p>

          <div className="mt-7 space-y-3.5">
            {ANALYSIS_STEPS.map((label, index) => {
              const done = index < activeStep
              const active = index === activeStep
              return (
                <motion.div
                  key={label}
                  initial={{ opacity: 0.45 }}
                  animate={{ opacity: done || active ? 1 : 0.45 }}
                  className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm transition ${
                    done
                      ? 'border-[var(--border-accent)] bg-[var(--accent-primary-soft)] text-[var(--text-primary)]'
                      : active
                        ? 'border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-primary)]'
                        : 'border-transparent bg-transparent text-[var(--text-muted)]'
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent-secondary)]" />
                  ) : active ? (
                    <Loader2 className="h-4 w-4 shrink-0 animate-spin text-[var(--accent-primary)]" />
                  ) : (
                    <span className="h-4 w-4 shrink-0 rounded-full border border-[var(--border-subtle)]" />
                  )}
                  <span>{label}</span>
                </motion.div>
              )
            })}
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="button"
              onClick={() => navigateTo('results')}
              className="text-xs font-medium text-[var(--text-muted)] underline-offset-4 hover:text-[var(--text-primary)] hover:underline"
            >
              Open report immediately
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
