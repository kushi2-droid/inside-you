import { FileText } from 'lucide-react'
import { useState } from 'react'
import { DIMENSIONS_MAP } from '../data/dimensions.ts'
import { ASSESSMENT_QUESTIONS } from '../data/questions.ts'
import type { EvidenceRef } from '../types/assessment.ts'

interface EvidenceBadgeListProps {
  evidence: EvidenceRef[]
  answers?: Record<string, string>
  readOnly?: boolean
}

const QUESTIONS_BY_ID = new Map(ASSESSMENT_QUESTIONS.map((q) => [q.id, q]))

export function EvidenceBadgeList({
  evidence,
  answers = {},
  readOnly = false,
}: EvidenceBadgeListProps) {
  const [selectedQId, setSelectedQId] = useState<string | null>(null)

  if (!evidence || evidence.length === 0) return null

  const activeRef = evidence.find((ref) => ref.questionId === selectedQId) ?? null
  const activeQuestion = activeRef ? QUESTIONS_BY_ID.get(activeRef.questionId) : undefined
  const activeChoice =
    activeQuestion && !readOnly
      ? activeQuestion.choices.find((c) => c.id === answers[activeQuestion.id])
      : undefined

  return (
    <div className="mt-3.5">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
          <FileText className="h-3 w-3" />
          Basis:
        </span>
        {evidence.map((ref) => {
          const isOpen = selectedQId === ref.questionId
          return (
            <button
              key={`${ref.questionId}_${ref.dimensionId}`}
              type="button"
              onClick={() => setSelectedQId(isOpen ? null : ref.questionId)}
              title={`Inspect supporting evidence from Question ${ref.order}`}
              className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition ${
                isOpen
                  ? 'border-[var(--border-accent)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--text-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]'
              }`}
            >
              <span className="font-mono-num">Q{ref.order}</span> &middot;{' '}
              {DIMENSIONS_MAP[ref.dimensionId].shortName}
            </button>
          )
        })}
      </div>

      {activeRef && (
        <div className="no-print mt-2.5 rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-inset)] p-3.5 text-xs">
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[var(--accent-primary)]">
            <span>
              Prompt {activeRef.order} &bull; {DIMENSIONS_MAP[activeRef.dimensionId].name}
            </span>
            <button
              type="button"
              onClick={() => setSelectedQId(null)}
              className="text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              Close
            </button>
          </div>
          <p className="mt-1.5 leading-relaxed text-[var(--text-secondary)]">
            {activeRef.summaryCue}
          </p>
          {activeQuestion && !readOnly && (
            <div className="mt-2.5 border-t border-[var(--border-subtle)] pt-2 text-[11px] text-[var(--text-muted)]">
              <div className="italic">“{activeQuestion.text}”</div>
              {activeChoice && (
                <div className="mt-1 text-[var(--text-primary)]">
                  Your selection: <span className="font-medium">{activeChoice.label}</span>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
