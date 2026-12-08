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
          <span className="atelier-label text-[var(--accent-primary)]">
            About &amp; Local Privacy Control
          </span>
          <h1 className="font-display mt-2.5 text-3xl font-semibold text-[var(--text-primary)] sm:text-5xl">
            How Your Information Is Handled
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            INSIDE YOU was engineered so your reflections remain strictly personal. Everything runs
            inside your browser—zero accounts, zero server storage, and zero transmission of
            individual answers.
          </p>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2">
          {[
            {
              icon: ServerOff,
              title: 'Zero External Transmission',
              text: 'All 50 assessment items, scoring rules, and report synthesis execute locally in JavaScript. Individual selections never leave your device.',
            },
            {
              icon: EyeOff,
              title: 'No Registration or Tracking',
              text: 'Zero login gates, zero email collection, zero advertising cookies, and zero behavioral analytics watching how you respond.',
            },
            {
              icon: Database,
              title: 'LocalStorage Exclusively',
              text: 'In-progress responses, active prompt position, private reflection notes, theme preference, and saved snapshots reside solely in this browser.',
            },
            {
              icon: Share2,
              title: 'Strictly Opt-In Summary Sharing',
              text: 'Generated summary links encode only the 8 normalized dimension scores (0–100)—never your individual answers or Reflection Room notes.',
            },
          ].map((card) => {
            const Icon = card.icon
            return (
              <div key={card.title} className="editorial-surface rounded-3xl p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="font-display mt-4 text-xl font-semibold text-[var(--text-primary)]">
                  {card.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {card.text}
                </p>
              </div>
            )
          })}
        </div>

        {/* Boundaries */}
        <div className="editorial-surface mt-6 rounded-3xl p-6 sm:p-7">
          <div className="flex items-start gap-4">
            <Lock className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-primary)]" />
            <div>
              <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                Intended Scope &amp; Boundaries
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                Dossiers prepared here exist solely for self-reflection. They must never be used for
                employment screening, academic selection, clinical care, or evaluating other
                individuals without consent.
              </p>
            </div>
          </div>
        </div>

        {/* Local Data Management */}
        <section className="editorial-elevated mt-8 rounded-3xl border border-[var(--border-accent)] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                Manage Stored Browser Data
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                Session:{' '}
                <strong className="font-mono-num text-[var(--text-primary)]">
                  {answeredCount}/{totalQuestions}
                </strong>{' '}
                &bull; Other Perspective:{' '}
                <strong className="font-mono-num text-[var(--text-primary)]">
                  {activeOtherPerspectiveCount}/{otherPerspectiveLimit}
                </strong>{' '}
                &bull; Snapshots:{' '}
                <strong className="font-mono-num text-[var(--text-primary)]">
                  {savedSnapshots.length}
                </strong>{' '}
                &bull; Notes:{' '}
                <strong className="font-mono-num text-[var(--text-primary)]">{notesCount}</strong>{' '}
                &bull; Character Mirror:{' '}
                <strong className="font-mono-num text-[var(--text-primary)]">
                  {mirrorScenarioCount}
                </strong>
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
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--tone-danger)]/40 bg-[var(--tone-danger-soft)] px-5 py-2.5 text-xs font-semibold text-[var(--tone-danger)] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Trash2 className="h-4 w-4" />
              Clear All Stored Data
            </button>
          </div>

          {clearedFeedback && (
            <div className="mt-4 flex items-center gap-2 rounded-2xl border border-[var(--tone-positive)]/40 bg-[var(--tone-positive-soft)] px-4 py-3 text-xs font-medium text-[var(--tone-positive)]">
              <Check className="h-4 w-4 shrink-0" />
              All local assessment answers, reflections, and snapshots have been cleared from this
              browser.
            </div>
          )}

          {savedSnapshots.length > 0 && (
            <div className="mt-6 border-t border-[var(--border-subtle)] pt-6">
              <h3 className="atelier-label text-[var(--text-muted)]">Saved Report Snapshots</h3>
              <div className="mt-3.5 space-y-2.5">
                {savedSnapshots.map((snap) => (
                  <div
                    key={snap.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-4.5 py-3.5"
                  >
                    <div>
                      <div className="font-display text-base font-semibold text-[var(--text-primary)]">
                        {snap.archetypeTitle}
                      </div>
                      <div className="font-mono-num text-[11px] text-[var(--text-muted)]">
                        Saved {new Date(snap.createdAt).toLocaleString()}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => navigateTo('results', { snapshot: snap.id })}
                        className="btn-luxury-secondary rounded-full px-3.5 py-1.5 text-xs font-semibold"
                      >
                        Open Dossier
                      </button>
                      <button
                        type="button"
                        onClick={() => removeSnapshot(snap.id)}
                        aria-label={`Delete saved report ${snap.archetypeTitle}`}
                        className="rounded-full p-2 text-[var(--text-muted)] transition hover:bg-[var(--tone-danger-soft)] hover:text-[var(--tone-danger)]"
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
        description="This permanently removes your saved assessment progress, private reflections, and any archived report snapshots from this browser's LocalStorage."
        confirmLabel="Clear all data"
        destructive
        onConfirm={handleConfirmClear}
        onCancel={() => setConfirmClearOpen(false)}
      />
    </div>
  )
}
