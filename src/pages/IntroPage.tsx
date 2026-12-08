import { motion } from 'framer-motion'
import { ArrowRight, Clock, Compass, HeartHandshake, RotateCcw, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { ConfirmModal } from '../components/ConfirmModal.tsx'
import { useAssessment } from '../context/useAssessment.ts'
import { ASSESSMENT_QUESTIONS } from '../data/questions.ts'
import { LUXURY_TRANSITION } from '../utils/motion.ts'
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
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={LUXURY_TRANSITION}
          className="editorial-surface rounded-[2rem] border border-[var(--border-accent)] p-7 sm:p-12"
        >
          <span className="atelier-label text-[var(--accent-primary)]">
            Prelude &bull; 50 Reflective Prompts
          </span>
          <h1 className="font-display mt-3 text-3xl font-semibold text-[var(--text-primary)] sm:text-5xl">
            Take your time. Notice your{' '}
            <em className="font-display font-medium italic text-[var(--accent-primary)]">
              patterns
            </em>
            .
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            This assessment explores eight interconnected areas of your everyday personality—how
            you process ideas, sustain social energy, steady emotions, weigh choices, stay
            motivated, navigate relationships, adapt to uncertainty, and observe yourself.
          </p>

          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {[
              {
                num: '01',
                icon: Clock,
                title: 'About 10–15 minutes',
                body: '50 prompts across reflection statements, everyday scenarios, and habits. There is never a timer—pause or return anytime.',
              },
              {
                num: '02',
                icon: Compass,
                title: 'No right or wrong answers',
                body: 'Every end of a tendency carries distinct merits and trade-offs. Choose what mirrors your actual habits, not ideals.',
              },
              {
                num: '03',
                icon: HeartHandshake,
                title: 'Honesty sharpens nuance',
                body: 'Answering faithfully across even mixed or paradoxical tendencies yields a far richer psychological portrait.',
              },
              {
                num: '04',
                icon: ShieldCheck,
                title: 'Non-clinical & local-first',
                body: 'INSIDE YOU is designed strictly for personal reflection inside your browser—never as a clinical test or score of worth.',
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 text-[var(--accent-primary)]" />
                      <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                        {item.title}
                      </h2>
                    </div>
                    <span className="font-mono-num text-[11px] text-[var(--text-muted)]">
                      {item.num}
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.body}
                  </p>
                </div>
              )
            })}
          </div>

          <div className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-5 py-4 text-xs leading-relaxed text-[var(--text-secondary)]">
            Every selection saves automatically in browser LocalStorage. Refreshing the page never
            erases your progress, and you may step backward to revise any response before completing.
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            {scoring.canGenerateReport ? (
              <>
                <button
                  type="button"
                  onClick={() => navigateTo('results')}
                  className="btn-luxury-primary inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-xs font-semibold tracking-wide sm:text-sm"
                >
                  View Completed Dossier
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmResetOpen(true)}
                  className="btn-luxury-secondary inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-xs font-semibold tracking-wide sm:text-sm"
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
                  className="btn-luxury-primary inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-xs font-semibold tracking-wide sm:text-sm"
                >
                  Resume Exploration ({answeredCount}/{totalQuestions})
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmResetOpen(true)}
                  className="btn-luxury-secondary inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-xs font-semibold tracking-wide sm:text-sm"
                >
                  <RotateCcw className="h-4 w-4" />
                  Start Over
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={handleStartFresh}
                className="btn-luxury-primary inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide"
              >
                Begin
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </motion.div>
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
