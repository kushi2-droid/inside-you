import { ArrowRight, Clock, Compass, HeartHandshake, RotateCcw, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { ConfirmModal } from '../components/ConfirmModal.tsx'
import { useAssessment } from '../context/useAssessment.ts'
import { ASSESSMENT_QUESTIONS } from '../data/questions.ts'
import { navigateTo } from '../utils/router.ts'

export function IntroPage() {
  const {
    answers,
    answeredCount,
    totalQuestions,
    hasInProgressSession,
    scoring,
    setCurrentIndex,
    restartAssessment,
  } = useAssessment()

  const [confirmResetOpen, setConfirmResetOpen] = useState(false)

  const handleStartFresh = () => {
    setCurrentIndex(0)
    navigateTo('assessment')
  }

  const handleResume = () => {
    const firstUnansweredIdx = ASSESSMENT_QUESTIONS.findIndex((q) => !answers[q.id])
    if (firstUnansweredIdx >= 0) {
      setCurrentIndex(firstUnansweredIdx)
    }
    navigateTo('assessment')
  }

  const handleConfirmReset = () => {
    restartAssessment()
    setConfirmResetOpen(false)
    navigateTo('assessment')
  }

  return (
    <div className="ambient-backdrop">
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="editorial-surface rounded-3xl p-7 sm:p-10">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-secondary)]">
            Before You Begin
          </span>
          <h1 className="font-display mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            Take your time. Notice your patterns.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            This assessment explores eight interconnected areas of your everyday personality—how
            you think through ideas, engage socially, process emotions, make choices, stay
            motivated, handle relationships, adapt to change, and observe yourself.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: Clock,
                title: 'About 10–15 minutes',
                body: '50 prompts across statements, scenarios, and habits. There is no timer—pause or resume anytime.',
              },
              {
                icon: Compass,
                title: 'No right or wrong answers',
                body: 'Every end of a spectrum carries distinct strengths and trade-offs. Choose what actually reflects you, not what sounds ideal.',
              },
              {
                icon: HeartHandshake,
                title: 'Honesty sharpens insight',
                body: 'Responding based on your genuine everyday tendencies—even when they feel mixed—produces a far more useful reflection.',
              },
              {
                icon: ShieldCheck,
                title: 'Not a clinical diagnosis',
                body: 'INSIDE YOU is a self-reflection framework stored strictly in your browser, not a medical or diagnostic evaluation.',
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4.5"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="h-4.5 w-4.5 text-[var(--accent-primary)]" />
                    <h2 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                      {item.title}
                    </h2>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.body}
                  </p>
                </div>
              )
            })}
          </div>

          <div className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
            Your selections save automatically to your browser after every prompt. You can step back
            to revise earlier choices at any point before generating your report.
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {scoring.canGenerateReport ? (
              <>
                <button
                  type="button"
                  onClick={() => navigateTo('results')}
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-primary-strong)]"
                >
                  View Completed Report
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmResetOpen(true)}
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-5 py-3.5 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--border-accent)]"
                >
                  <RotateCcw className="h-4 w-4" />
                  Retake Assessment
                </button>
              </>
            ) : hasInProgressSession ? (
              <>
                <button
                  type="button"
                  onClick={handleResume}
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-primary-strong)]"
                >
                  Resume Assessment ({answeredCount}/{totalQuestions})
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmResetOpen(true)}
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-5 py-3.5 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--border-accent)]"
                >
                  <RotateCcw className="h-4 w-4" />
                  Start Over
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={handleStartFresh}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-primary-strong)]"
              >
                Start assessment
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      <ConfirmModal
        open={confirmResetOpen}
        title="Start assessment over?"
        description={`You currently have ${answeredCount} of ${totalQuestions} saved answers. Starting fresh will clear those answers and return to Question 1.`}
        confirmLabel="Clear progress & restart"
        destructive
        onConfirm={handleConfirmReset}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </div>
  )
}
