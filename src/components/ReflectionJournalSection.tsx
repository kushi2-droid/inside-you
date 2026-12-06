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
    <section className="editorial-surface print-break-avoid mt-8 rounded-3xl p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-secondary)]">
            <Lightbulb className="h-4 w-4" />
            Private Space
          </div>
          <h2 className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)]">
            The Reflection Room
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Five questions shaped specifically by your assessment patterns. Write private thoughts
            stored solely on this device, and delete them anytime.
          </p>
        </div>

        {!readOnly && totalSavedNotes > 0 && (
          <button
            type="button"
            onClick={() => setConfirmClearAllOpen(true)}
            className="no-print inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-400 transition hover:bg-rose-500/20"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete All Reflections ({totalSavedNotes})
          </button>
        )}
      </div>

      <div className="mt-6 space-y-4">
        {prompts.map((item, idx) => {
          const savedNote = readOnly ? '' : (journal.notes[item.id] ?? '')
          const hasNote = savedNote.trim().length > 0
          const isOpen = expandedKey === item.id

          return (
            <div
              key={item.id}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                  Prompt {idx + 1} &bull; {item.topic}
                </span>
                <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-0.5 text-[11px] text-[var(--text-muted)]">
                  {item.basisNote}
                </span>
              </div>

              <p className="font-display mt-2.5 text-base font-semibold leading-snug text-[var(--text-primary)]">
                {item.question}
              </p>

              <EvidenceBadgeList
                evidence={item.evidence}
                answers={answers}
                readOnly={readOnly}
              />

              {!readOnly && (
                <div className="mt-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setExpandedKey(isOpen ? null : item.id)}
                      className="no-print inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-secondary)] hover:underline"
                    >
                      <PenLine className="h-3.5 w-3.5" />
                      {isOpen
                        ? 'Collapse editor'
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
                        className="no-print inline-flex items-center gap-1 text-xs font-medium text-rose-400 hover:underline"
                      >
                        <Trash2 className="h-3 w-3" />
                        Delete note
                      </button>
                    )}
                  </div>

                  {(isOpen || hasNote) && (
                    <div className="mt-2.5">
                      {isOpen ? (
                        <textarea
                          rows={3}
                          value={savedNote}
                          onChange={(e) => updateJournalNote(item.id, e.target.value)}
                          placeholder="Your private reflection (stored strictly in this browser's LocalStorage)..."
                          className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 text-xs leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                        />
                      ) : (
                        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 p-3.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                          <span className="font-semibold text-[var(--text-muted)]">
                            Private reflection:{' '}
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
