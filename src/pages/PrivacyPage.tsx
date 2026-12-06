import { Check, Database, EyeOff, Lock, ServerOff, Share2, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { ConfirmModal } from '../components/ConfirmModal.tsx'
import { useAssessment } from '../context/useAssessment.ts'
import { navigateTo } from '../utils/router.ts'

export function PrivacyPage() {
  const {
    answeredCount,
    totalQuestions,
    savedSnapshots,
    journal,
    otherPerspectiveAnswers,
    otherPerspectiveLimit,
    characterMirrorState,
    clearEverything,
    removeSnapshot,
  } = useAssessment()

  const notesCount = Object.keys(journal.notes).filter(
    (k) => (journal.notes[k] ?? '').trim().length > 0,
  ).length
  const totalOtherPerspectiveCount = Object.keys(otherPerspectiveAnswers).filter((k) =>
    Boolean(otherPerspectiveAnswers[k]),
  ).length
  let activeOtherPerspectiveCount = 0
  for (let i = 1; i <= otherPerspectiveLimit; i += 1) {
    const id = `op${String(i).padStart(2, '0')}`
    if (otherPerspectiveAnswers[id]) activeOtherPerspectiveCount += 1
  }
  const mirrorScenarioCount = Object.keys(characterMirrorState.scenarioAnswers).filter((k) =>
    Boolean(characterMirrorState.scenarioAnswers[k]),
  ).length

  const [confirmClearOpen, setConfirmClearOpen] = useState(false)
  const [clearedFeedback, setClearedFeedback] = useState(false)

  const handleConfirmClear = () => {
    clearEverything()
    setConfirmClearOpen(false)
    setClearedFeedback(true)
    setTimeout(() => setClearedFeedback(false), 4000)
  }

  return (
    <div className="ambient-backdrop">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-secondary)]">
            Privacy &amp; Data Control
          </span>
          <h1 className="font-display mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            How Your Information Is Handled
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            INSIDE YOU was engineered so your reflections remain strictly personal. Everything runs
            in your browser—no accounts, no backend database, and no transmission of individual
            answers.
          </p>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2">
          {[
            {
              icon: ServerOff,
              title: 'No External Transmission',
              text: 'All 50 questions, scoring algorithms, and report synthesis execute locally in browser JavaScript. Your answers are never uploaded to a server.',
            },
            {
              icon: EyeOff,
              title: 'No Registration or Tracking',
              text: 'No sign-up, email address, cookies, or third-party behavioral analytics track how you answer sensitive reflection prompts.',
            },
            {
              icon: Database,
              title: 'LocalStorage Only for Continuity',
              text: 'In-progress answers, active question index, theme mode, and any reports you choose to save stay strictly inside this browser’s LocalStorage.',
            },
            {
              icon: Share2,
              title: 'Privacy-Preserving Opt-In Sharing',
              text: 'Sharing is strictly opt-in. Generated share links encode only the 8 numerical summary scores (0–100)—never your individual answers or personal notes.',
            },
          ].map((card) => {
            const Icon = card.icon
            return (
              <div key={card.title} className="editorial-surface rounded-2xl p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="font-display mt-4 text-base font-semibold text-[var(--text-primary)]">
                  {card.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {card.text}
                </p>
              </div>
            )
          })}
        </div>

        {/* High-Stakes Disclaimer */}
        <div className="editorial-surface mt-6 rounded-2xl p-6">
          <div className="flex items-start gap-3.5">
            <Lock className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-primary)]" />
            <div>
              <h2 className="font-display text-base font-semibold text-[var(--text-primary)]">
                Intended Scope &amp; Boundaries
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                Scores generated here are meant solely for personal insight. They must not be used
                for employment screening, educational admissions, clinical evaluation, or any
                high-stakes selection decisions.
              </p>
            </div>
          </div>
        </div>

        {/* Local Data Management */}
        <section className="editorial-surface mt-8 rounded-2xl p-6 sm:p-7">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                Manage Stored Browser Data
              </h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Current session:{' '}
                <strong className="text-[var(--text-primary)]">
                  {answeredCount}/{totalQuestions}
                </strong>{' '}
                answers &bull; Other Perspective:{' '}
                <strong className="text-[var(--text-primary)]">
                  {activeOtherPerspectiveCount}/{otherPerspectiveLimit}
                </strong>{' '}
                &bull; Saved snapshots:{' '}
                <strong className="text-[var(--text-primary)]">{savedSnapshots.length}</strong>{' '}
                &bull; Private reflections:{' '}
                <strong className="text-[var(--text-primary)]">{notesCount}</strong>{' '}
                &bull; Character Mirror scenarios:{' '}
                <strong className="text-[var(--text-primary)]">{mirrorScenarioCount}</strong>
              </p>
            </div>

            <button
              type="button"
              onClick={() => setConfirmClearOpen(true)}
              disabled={
                answeredCount === 0 &&
                totalOtherPerspectiveCount === 0 &&
                savedSnapshots.length === 0 &&
                notesCount === 0 &&
                mirrorScenarioCount === 0
              }
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-2.5 text-sm font-semibold text-rose-400 transition hover:bg-rose-500/20 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Trash2 className="h-4 w-4" />
              Clear All Stored Data
            </button>
          </div>

          {clearedFeedback && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm text-emerald-300">
              <Check className="h-4 w-4" />
              All local assessment answers and saved snapshots have been cleared from this browser.
            </div>
          )}

          {savedSnapshots.length > 0 && (
            <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Saved Report Snapshots
              </h3>
              <div className="mt-3 space-y-2.5">
                {savedSnapshots.map((snap) => (
                  <div
                    key={snap.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-3"
                  >
                    <div>
                      <div className="text-sm font-semibold text-[var(--text-primary)]">
                        {snap.archetypeTitle}
                      </div>
                      <div className="text-xs text-[var(--text-muted)]">
                        Saved {new Date(snap.createdAt).toLocaleString()}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => navigateTo('results', { snapshot: snap.id })}
                        className="rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-accent)]"
                      >
                        View
                      </button>
                      <button
                        type="button"
                        onClick={() => removeSnapshot(snap.id)}
                        aria-label={`Delete saved report ${snap.archetypeTitle}`}
                        className="rounded-lg p-1.5 text-[var(--text-muted)] transition hover:bg-rose-500/15 hover:text-rose-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>

      <ConfirmModal
        open={confirmClearOpen}
        title="Clear all stored assessment data?"
        description="This permanently removes your saved assessment progress and any saved report snapshots from this browser's LocalStorage."
        confirmLabel="Clear all data"
        destructive
        onConfirm={handleConfirmClear}
        onCancel={() => setConfirmClearOpen(false)}
      />
    </div>
  )
}
