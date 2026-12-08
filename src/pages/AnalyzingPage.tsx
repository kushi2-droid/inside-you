import { motion } from 'framer-motion'
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useAssessment } from '../context/useAssessment.ts'
import { LUXURY_TRANSITION } from '../utils/motion.ts'
import { navigateTo } from '../utils/router.ts'

const ANALYSIS_STEPS = [
  'Reviewing all 50 prompt responses locally',
  'Calculating weighted multi-dimensional balance',
  'Evaluating response consistency & pattern paradoxes',
  'Composing your personal psychological monograph',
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
          <div className="editorial-surface rounded-3xl p-8 text-center sm:p-10">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--tone-caution)]/40 bg-[var(--tone-caution-soft)] text-[var(--tone-caution)]">
              <AlertCircle className="h-6 w-6" />
            </div>
            <h1 className="font-display mt-5 text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
              Assessment Incomplete
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              You have completed {scoring.completeness.answeredCount} of {totalQuestions} prompts.
              To avoid misleading partial scores, INSIDE YOU synthesizes your dossier once all 50
              responses are recorded.
            </p>
            <button
              type="button"
              onClick={() => {
                setCurrentIndex(firstMissing - 1)
                navigateTo('assessment')
              }}
              className="btn-luxury-primary mt-7 inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold tracking-wide"
            >
              Continue at Prompt {firstMissing}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="ambient-backdrop">
      <div className="mx-auto flex min-h-[76vh] max-w-xl items-center justify-center px-4 py-16 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={LUXURY_TRANSITION}
          className="editorial-elevated w-full rounded-[2rem] border border-[var(--border-accent)] p-8 sm:p-11"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
              <Loader2 className="h-5 w-5 animate-spin" />
            </div>
            <div>
              <span className="atelier-label text-[var(--accent-primary)]">Local Synthesis</span>
              <h1 className="font-display mt-0.5 text-2xl font-semibold text-[var(--text-primary)]">
                Organizing Your Patterns
              </h1>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
            Computing normalized dimension axes and combination narratives privately in your browser.
          </p>

          <div className="mt-8 space-y-3">
            {ANALYSIS_STEPS.map((label, index) => {
              const done = index < activeStep
              const active = index === activeStep
              return (
                <motion.div
                  key={label}
                  initial={{ opacity: 0.45 }}
                  animate={{ opacity: done || active ? 1 : 0.45 }}
                  className={`flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-xs transition sm:text-sm ${
                    done
                      ? 'border-[var(--border-accent)] bg-[var(--accent-primary-soft)] text-[var(--text-primary)]'
                      : active
                        ? 'border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--text-primary)]'
                        : 'border-transparent bg-transparent text-[var(--text-muted)]'
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                  ) : active ? (
                    <Loader2 className="h-4 w-4 shrink-0 animate-spin text-[var(--accent-secondary)]" />
                  ) : (
                    <span className="h-4 w-4 shrink-0 rounded-full border border-[var(--border-subtle)]" />
                  )}
                  <span>{label}</span>
                </motion.div>
              )
            })}
          </div>

          <div className="mt-7 flex justify-end">
            <button
              type="button"
              onClick={() => navigateTo('results')}
              className="text-xs font-medium text-[var(--text-muted)] underline-offset-4 transition hover:text-[var(--accent-primary)] hover:underline"
            >
              Open dossier immediately &rarr;
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
