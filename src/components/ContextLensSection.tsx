import { Layers, RotateCcw, Sliders } from 'lucide-react'
import { useMemo, useState } from 'react'
import { DIMENSIONS } from '../data/dimensions.ts'
import { buildContextLenses } from '../engine/comparison.ts'
import { generatePersonalizedReport } from '../engine/interpretation.ts'
import {
  DIMENSION_IDS,
  type AssessmentScoringResult,
  type DimensionId,
} from '../types/assessment.ts'
import { buildScoringResultFromAggregateScores } from '../utils/share.ts'

interface ContextLensSectionProps {
  scoring: AssessmentScoringResult
}

export function ContextLensSection({ scoring }: ContextLensSectionProps) {
  const [activeTab, setActiveTab] = useState<'contexts' | 'sandbox'>('contexts')
  const [offsets, setOffsets] = useState<Partial<Record<DimensionId, number>>>({})

  const lenses = useMemo(() => buildContextLenses(scoring), [scoring])

  const hasOffsets = DIMENSION_IDS.some((id) => (offsets[id] ?? 0) !== 0)

  const sandboxReport = useMemo(() => {
    const adjustedScores = {} as Record<DimensionId, number>
    for (const dimId of DIMENSION_IDS) {
      const base = scoring.dimensions[dimId].score
      const delta = offsets[dimId] ?? 0
      adjustedScores[dimId] = Math.max(0, Math.min(100, base + delta))
    }
    const simulatedScoring = buildScoringResultFromAggregateScores(adjustedScores)
    const simulatedReport = generatePersonalizedReport(simulatedScoring)
    return { adjustedScores, simulatedReport }
  }, [scoring, offsets])

  const handleNudge = (dimId: DimensionId, value: number) => {
    setOffsets((prev) => ({ ...prev, [dimId]: value }))
  }

  return (
    <section className="editorial-surface print-break-avoid mt-7 rounded-3xl p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="atelier-label flex items-center gap-2 text-[var(--accent-primary)]">
            <Layers className="h-3.5 w-3.5" />
            Situational Dynamics
          </div>
          <h2 className="font-display mt-2 text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
            How Your Pattern Shifts Across Contexts
          </h2>
        </div>

        <div className="no-print inline-flex rounded-full border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-1">
          <button
            type="button"
            onClick={() => setActiveTab('contexts')}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              activeTab === 'contexts'
                ? 'btn-luxury-primary'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            Context Lens
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('sandbox')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              activeTab === 'sandbox'
                ? 'btn-luxury-primary'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Sliders className="h-3 w-3" />
            What-If Sandbox
          </button>
        </div>
      </div>

      {activeTab === 'contexts' ? (
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {lenses.map((lens) => (
            <div
              key={lens.id}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-5"
            >
              <div className="atelier-label text-[var(--accent-secondary)]">{lens.subtitle}</div>
              <h3 className="font-display mt-1.5 text-xl font-semibold text-[var(--text-primary)]">
                {lens.contextTitle}
              </h3>
              <div className="mt-2.5 inline-block rounded-full border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] px-3 py-0.5 text-[11px] font-medium text-[var(--accent-primary)]">
                {lens.tendencyHeadline}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                {lens.description}
              </p>
              <div className="mt-3 text-[11px] text-[var(--text-muted)]">
                Key anchor: {lens.anchorDimension}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-print mt-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-4.5 py-3.5 text-xs text-[var(--text-secondary)]">
            <span>
              <strong>Interactive Explorer:</strong> Nudge dimensions temporarily (&minus;25 to
              +25) to observe how your archetype and blind spots shift. Saved scores remain untouched.
            </span>
            {hasOffsets && (
              <button
                type="button"
                onClick={() => setOffsets({})}
                className="btn-luxury-secondary inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-semibold"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset to actual
              </button>
            )}
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
              {DIMENSIONS.map((dim) => {
                const offset = offsets[dim.id] ?? 0
                const previewScore = sandboxReport.adjustedScores[dim.id]
                return (
                  <div
                    key={dim.id}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <label
                        htmlFor={`sandbox-${dim.id}`}
                        className="font-semibold text-[var(--text-primary)]"
                      >
                        {dim.name}
                      </label>
                      <span className="font-mono-num font-semibold text-[var(--accent-primary)]">
                        {previewScore}
                        {offset !== 0 && (
                          <span className="ml-1 text-[10px] text-[var(--text-muted)]">
                            ({offset > 0 ? `+${offset}` : offset})
                          </span>
                        )}
                      </span>
                    </div>
                    <input
                      id={`sandbox-${dim.id}`}
                      type="range"
                      min={-25}
                      max={25}
                      step={5}
                      value={offset}
                      onChange={(e) => handleNudge(dim.id, Number(e.target.value))}
                      className="mt-3 w-full accent-[var(--accent-primary)]"
                    />
                  </div>
                )
              })}
            </div>

            <div className="editorial-elevated rounded-3xl border border-[var(--border-accent)] p-6 lg:col-span-5">
              <span className="atelier-label text-[var(--accent-secondary)]">
                {hasOffsets ? 'Simulated Pattern Shift' : 'Current Baseline Pattern'}
              </span>
              <h3 className="font-display mt-2 text-2xl font-semibold text-[var(--text-primary)]">
                {sandboxReport.simulatedReport.archetypeTitle}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {sandboxReport.simulatedReport.archetypeSubtitle}
              </p>

              <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                <div className="atelier-label text-[var(--text-muted)]">Emerging Strength</div>
                <p className="mt-1.5 text-xs font-semibold text-[var(--text-primary)]">
                  {sandboxReport.simulatedReport.strengths[0]?.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {sandboxReport.simulatedReport.strengths[0]?.detail}
                </p>
              </div>

              <div className="mt-4 border-t border-[var(--border-subtle)] pt-4">
                <div className="atelier-label text-[var(--text-muted)]">Trade-Off to Watch</div>
                <p className="mt-1.5 text-xs font-semibold text-[var(--text-primary)]">
                  {sandboxReport.simulatedReport.blindSpots[0]?.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {sandboxReport.simulatedReport.blindSpots[0]?.detail}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
