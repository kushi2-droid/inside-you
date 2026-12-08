import { Lightbulb, PenLine, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useAssessment } from '../context/useAssessment.ts'
import type { ReflectionRoomPrompt } from '../types/assessment.ts'
import { ConfirmModal } from './ConfirmModal.tsx'
import { EvidenceBadgeList } from './EvidenceBadgeList.tsx'

interface ReflectionJournalSectionProps {
  prompts: ReflectionRoomPrompt[]
  answers?: Record<string, string>
  readOnly?: boolean
}

export function ReflectionJournalSection({
  prompts,
  answers = {},
  readOnly = false,
}: ReflectionJournalSectionProps) {
  const { journal, updateJournalNote, clearJournalNotes } = useAssessment()
  const [expandedKey, setExpandedKey] = useState<string | null>(null)
  const [confirmClearAllOpen, setConfirmClearAllOpen] = useState(false)

  const totalSavedNotes = Object.keys(journal.notes).filter(
    (k) => (journal.notes[k] ?? '').trim().length > 0,
  ).length

  return (
    <section className="editorial-surface print-break-avoid mt-8 rounded-3xl p-6 sm:p-9">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <div className="atelier-label flex items-center gap-2 text-[var(--accent-primary)]">
            <Lightbulb className="h-3.5 w-3.5" />
            Private Study
          </div>
          <h2 className="font-display mt-2 text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
            The Reflection Room
          </h2>
          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
            Five open questions tailored to your profile. Private entries save exclusively inside
            this browser and may be edited or erased anytime.
          </p>
        </div>

        {!readOnly && totalSavedNotes > 0 && (
          <button
            type="button"
            onClick={() => setConfirmClearAllOpen(true)}
            className="no-print inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--tone-danger)]/40 bg-[var(--tone-danger-soft)] px-4 py-2 text-xs font-semibold text-[var(--tone-danger)] transition hover:opacity-90"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete All Notes ({totalSavedNotes})
          </button>
        )}
      </div>

      <div className="mt-7 space-y-4">
        {prompts.map((item, idx) => {
          const savedNote = readOnly ? '' : (journal.notes[item.id] ?? '')
          const hasNote = savedNote.trim().length > 0
          const isOpen = expandedKey === item.id

          return (
            <div
              key={item.id}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                  Prompt 0{idx + 1} &bull; {item.topic}
                </span>
                <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-0.5 text-[11px] text-[var(--text-muted)]">
                  {item.basisNote}
                </span>
              </div>

              <p className="font-display mt-3 text-xl font-semibold leading-snug text-[var(--text-primary)]">
                {item.question}
              </p>

              <EvidenceBadgeList
                evidence={item.evidence}
                answers={answers}
                readOnly={readOnly}
              />

              {!readOnly && (
                <div className="mt-4">
                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setExpandedKey(isOpen ? null : item.id)}
                      className="no-print inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                    >
                      <PenLine className="h-3.5 w-3.5" />
                      {isOpen
                        ? 'Close editor'
                        : hasNote
                          ? 'Edit private reflection'
                          : 'Write private reflection'}
                    </button>

                    {hasNote && (
                      <button
                        type="button"
                        onClick={() => {
                          updateJournalNote(item.id, '')
                          if (isOpen) setExpandedKey(null)
                        }}
                        className="no-print inline-flex items-center gap-1 text-xs font-medium text-[var(--tone-danger)] hover:underline"
                      >
                        <Trash2 className="h-3 w-3" />
                        Delete note
                      </button>
                    )}
                  </div>

                  {(isOpen || hasNote) && (
                    <div className="mt-3">
                      {isOpen ? (
                        <textarea
                          rows={3}
                          value={savedNote}
                          onChange={(e) => updateJournalNote(item.id, e.target.value)}
                          placeholder="Write your private reflection (saved strictly on this device)..."
                          className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 text-xs leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-accent)] focus:outline-none"
                        />
                      ) : (
                        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/80 p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                          <span className="font-semibold text-[var(--text-muted)]">
                            Private note:{' '}
                          </span>
                          {savedNote}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>

      <ConfirmModal
        open={confirmClearAllOpen}
        title="Delete all private reflections?"
        description="This permanently removes every private note you wrote in the Reflection Room from this browser."
        confirmLabel="Delete all reflections"
        destructive
        onConfirm={() => {
          clearJournalNotes()
          setExpandedKey(null)
          setConfirmClearAllOpen(false)
        }}
        onCancel={() => setConfirmClearAllOpen(false)}
      />
    </section>
  )
}
