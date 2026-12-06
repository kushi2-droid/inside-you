import {
  AlertCircle,
  ArrowRight,
  GitCompareArrows,
  History,
  Link2,
  RotateCcw,
  X,
} from 'lucide-react'
import { useState } from 'react'
import {
  compareProfiles,
  resolveSharedProfileFromInput,
  type ComparisonMode,
} from '../engine/comparison.ts'
import type { AssessmentScoringResult, SavedReportSnapshot } from '../types/assessment.ts'
import { buildScoringResultFromAggregateScores } from '../utils/share.ts'

export interface ActiveComparisonState {
  mode: ComparisonMode
  label: string
  scoring: AssessmentScoringResult
}

interface CompareProfilesPanelProps {
  primaryScoring: AssessmentScoringResult
  savedSnapshots: SavedReportSnapshot[]
  activeComparison: ActiveComparisonState | null
  onSelectComparison: (next: ActiveComparisonState | null) => void
  onSaveAndRetake?: () => void
}

export function CompareProfilesPanel({
  primaryScoring,
  savedSnapshots,
  activeComparison,
  onSelectComparison,
  onSaveAndRetake,
}: CompareProfilesPanelProps) {
  const [linkInput, setLinkInput] = useState('')
  const [linkError, setLinkError] = useState<string | null>(null)

  const handleLoadSharedComparison = () => {
    setLinkError(null)
    const resolved = resolveSharedProfileFromInput(linkInput)
    if (!resolved) {
      setLinkError(
        'Could not decode a valid INSIDE YOU summary link or code. Paste the full share URL or token.',
      )
      return
    }
    onSelectComparison({
      mode: 'shared',
      label: `Shared: ${resolved.archetypeTitle}`,
      scoring: resolved.scoring,
    })
  }

  const handleSelectSnapshot = (snapshot: SavedReportSnapshot) => {
    setLinkError(null)
    const scoring = buildScoringResultFromAggregateScores(snapshot.scores)
    const dateLabel = new Date(snapshot.createdAt).toLocaleDateString()
    onSelectComparison({
      mode: 'snapshot',
      label: `${snapshot.archetypeTitle} (${dateLabel})`,
      scoring,
    })
  }

  const comparisonResult = activeComparison
    ? compareProfiles(
        primaryScoring,
        activeComparison.scoring,
        activeComparison.label,
        activeComparison.mode,
      )
    : null

  return (
    <section className="editorial-surface print-break-avoid mt-6 rounded-2xl p-6 sm:p-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-secondary)]">
            <GitCompareArrows className="h-4 w-4" />
            Personality Evolution &amp; Profile Mirror
          </div>
          <h2 className="font-display mt-1.5 text-xl font-bold text-[var(--text-primary)]">
            Track Changes Over Time or Compare With Someone Else
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[var(--text-secondary)]">
            Save snapshots before retaking the assessment to observe how your tendencies shift over
            time (changes reflect evolving contexts—never automatic improvement or decline), or paste
            another person’s opt-in summary link.
          </p>
        </div>

        <div className="no-print flex flex-wrap gap-2">
          {onSaveAndRetake && (
            <button
              type="button"
              onClick={onSaveAndRetake}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-primary)] transition hover:opacity-90"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Save Snapshot &amp; Retake
            </button>
          )}
          {activeComparison && (
            <button
              type="button"
              onClick={() => onSelectComparison(null)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:border-rose-500/40 hover:text-rose-400"
            >
              <X className="h-3.5 w-3.5" />
              Clear Overlay
            </button>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="no-print mt-5 grid gap-4 lg:grid-cols-12">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4 lg:col-span-6">
          <label
            htmlFor="compare-share-input"
            className="flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)]"
          >
            <Link2 className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
            Paste another person’s opt-in summary link or share code
          </label>
          <div className="mt-2.5 flex flex-col gap-2 sm:flex-row">
            <input
              id="compare-share-input"
              type="text"
              value={linkInput}
              onChange={(e) => {
                setLinkInput(e.target.value)
                if (linkError) setLinkError(null)
              }}
              placeholder="https://.../#/results?share=v1... or token"
              className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
            />
            <button
              type="button"
              onClick={handleLoadSharedComparison}
              disabled={linkInput.trim().length === 0}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[var(--accent-primary-strong)] disabled:cursor-not-allowed disabled:opacity-45"
            >
              Compare Overlay
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          {linkError && (
            <p className="mt-2 flex items-center gap-1.5 text-xs text-rose-400">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{linkError}</span>
            </p>
          )}
        </div>

        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4 lg:col-span-6">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)]">
            <History className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
            Personality Evolution Timeline (Saved Local Snapshots)
          </div>
          {savedSnapshots.length === 0 ? (
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
              No saved snapshots yet. Click <strong>Save Report</strong> or{' '}
              <strong>Save Snapshot &amp; Retake</strong> to record your current profile baseline for
              longitudinal comparison.
            </p>
          ) : (
            <div className="mt-2.5 flex flex-wrap gap-2">
              {savedSnapshots.slice(0, 6).map((snap) => {
                const dateStr = new Date(snap.createdAt).toLocaleDateString()
                return (
                  <button
                    key={snap.id}
                    type="button"
                    onClick={() => handleSelectSnapshot(snap)}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-left text-xs transition hover:border-[var(--border-accent)]"
                  >
                    <div className="font-medium text-[var(--text-primary)]">
                      {snap.archetypeTitle}
                    </div>
                    <div className="text-[10px] text-[var(--text-muted)]">{dateStr}</div>
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </div>

      {/* Comparison Breakdown */}
      {comparisonResult && (
        <div className="mt-6 space-y-5 border-t border-[var(--border-subtle)] pt-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] px-5 py-4">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-secondary)]">
                Comparing Against
              </span>
              <div className="font-display text-base font-bold text-[var(--text-primary)]">
                {comparisonResult.comparisonLabel}
              </div>
              <div className="text-xs text-[var(--text-secondary)]">
                Profile archetype: {comparisonResult.comparisonArchetype}
              </div>
            </div>
            <div className="text-right">
              <div className="font-display text-2xl font-bold text-[var(--text-primary)]">
                {comparisonResult.alignmentPercent}%
              </div>
              <div className="text-[11px] text-[var(--text-muted)]">Overall Pattern Alignment</div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {comparisonResult.deltas.map((item) => (
              <div
                key={item.dimensionId}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[var(--text-primary)]">{item.shortName}</span>
                  <span
                    className={`font-semibold ${
                      item.absDelta <= 6
                        ? 'text-[var(--accent-secondary)]'
                        : 'text-[var(--accent-primary)]'
                    }`}
                  >
                    {item.delta > 0 ? `+${item.delta}` : item.delta} pts
                  </span>
                </div>
                <div className="mt-2 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                    <span>Current: {item.primaryScore}</span>
                    <span>Previous/Other: {item.comparisonScore}</span>
                  </div>
                  <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-canvas)]">
                    <div
                      className="h-full rounded-full bg-[var(--accent-primary)]"
                      style={{ width: `${item.primaryScore}%` }}
                    />
                  </div>
                  <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-canvas)]">
                    <div
                      className="h-full rounded-full bg-[var(--accent-secondary)]"
                      style={{ width: `${item.comparisonScore}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {comparisonResult.insights.map((insight) => (
              <div
                key={insight.title}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4"
              >
                <h3 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                  {insight.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {insight.detail}
                </p>
                {insight.prompt && (
                  <p className="mt-2.5 rounded-lg border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] px-3 py-2 text-[11px] italic text-[var(--text-primary)]">
                    Dialogue idea: {insight.prompt}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
