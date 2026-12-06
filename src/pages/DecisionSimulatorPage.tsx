import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Info,
  Layers,
  LayoutGrid,
  RotateCcw,
  Sparkles,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { SessionLimitPicker } from '../components/SessionLimitPicker.tsx'
import { DECISION_DILEMMAS } from '../data/decisionDilemmas.ts'
import { DIMENSIONS_MAP } from '../data/dimensions.ts'
import type { DimensionId, ModuleLimit } from '../types/assessment.ts'
import { navigateTo } from '../utils/router.ts'
import { loadSimulatorLimit, saveSimulatorLimit } from '../utils/storage.ts'

export function DecisionSimulatorPage() {
  const [limit, setLimit] = useState<ModuleLimit>(() => loadSimulatorLimit())
  const [activeIndex, setActiveIndex] = useState(0)
  const [viewMode, setViewMode] = useState<'focused' | 'all'>('focused')
  const [selectedByDilemma, setSelectedByDilemma] = useState<Record<string, string>>({})

  const activeDilemmas = useMemo(() => DECISION_DILEMMAS.slice(0, limit), [limit])
  const boundedIndex = Math.min(activeDilemmas.length - 1, Math.max(0, activeIndex))
  const currentDilemma = activeDilemmas[boundedIndex] ?? activeDilemmas[0]

  const exploredInSession = activeDilemmas.filter((d) => Boolean(selectedByDilemma[d.id])).length
  const progressPct = Math.round((exploredInSession / activeDilemmas.length) * 100)

  const sessionTendencyTally = useMemo(() => {
    const counts: Partial<Record<DimensionId, { count: number; directions: string[] }>> = {}
    for (const dilemma of activeDilemmas) {
      const choiceId = selectedByDilemma[dilemma.id]
      if (!choiceId) continue
      const choice = dilemma.choices.find((c) => c.id === choiceId)
      if (!choice) continue
      for (const t of choice.reflectedTendencies) {
        const entry = counts[t.dimensionId] ?? { count: 0, directions: [] }
        entry.count += t.strength === 'primary' ? 2 : 1
        if (!entry.directions.includes(t.direction)) {
          entry.directions.push(t.direction)
        }
        counts[t.dimensionId] = entry
      }
    }
    return Object.entries(counts)
      .map(([dimId, data]) => ({
        dimensionId: dimId as DimensionId,
        name: DIMENSIONS_MAP[dimId as DimensionId].name,
        accentHex: DIMENSIONS_MAP[dimId as DimensionId].accentHex,
        weight: data.count,
        latestDirection: data.directions[data.directions.length - 1],
      }))
      .sort((a, b) => b.weight - a.weight)
  }, [activeDilemmas, selectedByDilemma])

  const handleChangeLimit = (nextLimit: ModuleLimit) => {
    setLimit(nextLimit)
    saveSimulatorLimit(nextLimit)
    if (activeIndex >= nextLimit) {
      setActiveIndex(nextLimit - 1)
    }
  }

  const activeChoice = currentDilemma.choices.find(
    (c) => c.id === selectedByDilemma[currentDilemma.id],
  )

  return (
    <div className="ambient-backdrop">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        {/* Studio Header */}
        <section className="editorial-surface rounded-3xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-primary)]">
                <Compass className="h-3.5 w-3.5" />
                Optional Scenario Studio
              </div>
              <h1 className="font-display mt-3 text-3xl font-bold text-[var(--text-primary)]">
                Decision Simulator
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                Choose a custom session length (5, 10, 15, or 20 dilemmas—much lighter than the
                standard 50-question assessment) and test choices freely to watch which tendencies
                and trade-offs emerge.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('focused')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    viewMode === 'focused'
                      ? 'bg-[var(--accent-primary)] text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" />
                  Focused Studio
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('all')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    viewMode === 'all'
                      ? 'bg-[var(--accent-primary)] text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  List All ({limit})
                </button>
              </div>

              {Object.keys(selectedByDilemma).length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedByDilemma({})
                    setActiveIndex(0)
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:border-rose-500/40 hover:text-rose-400"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Choices
                </button>
              )}
            </div>
          </div>

          <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
            <SessionLimitPicker value={limit} onChange={handleChangeLimit} unitLabel="dilemma" />
          </div>

          <div className="mt-4 flex flex-col justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-3 text-xs text-[var(--text-secondary)] sm:flex-row sm:items-center">
            <div className="flex items-start gap-2">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-secondary)]" />
              <span>
                <strong>Separate from scored assessment:</strong> Exploratory choices here never
                modify your 50-question assessment scores.
              </span>
            </div>
            <div className="shrink-0 font-semibold text-[var(--text-primary)]">
              Explored {exploredInSession}/{activeDilemmas.length} ({progressPct}%)
            </div>
          </div>
        </section>

        {/* Focused Two-Column Interactive Studio */}
        {viewMode === 'focused' ? (
          <div className="mt-6 grid items-start gap-6 lg:grid-cols-12">
            {/* Left: Dilemma Card + Step Strip */}
            <div className="space-y-4 lg:col-span-7">
              {/* Quick Step Pill Strip */}
              <div className="editorial-surface rounded-2xl p-3.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  {activeDilemmas.map((item, idx) => {
                    const explored = Boolean(selectedByDilemma[item.id])
                    const current = idx === boundedIndex
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Dilemma ${idx + 1}${explored ? ' (explored)' : ''}`}
                        className={`flex h-7 min-w-[28px] items-center justify-center rounded-lg px-2 text-xs font-semibold transition ${
                          current
                            ? 'bg-[var(--accent-primary)] text-white'
                            : explored
                              ? 'border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] text-[var(--text-primary)]'
                              : 'border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {idx + 1}
                      </button>
                    )
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.section
                  key={currentDilemma.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="editorial-surface rounded-3xl p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-0.5 text-[11px] font-medium text-[var(--accent-secondary)]">
                      Dilemma {boundedIndex + 1} of {activeDilemmas.length} &bull;{' '}
                      {currentDilemma.category}
                    </span>
                    <span className="text-[11px] text-[var(--text-muted)]">
                      Click any option to inspect trade-offs
                    </span>
                  </div>

                  <h2 className="font-display mt-3 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                    {currentDilemma.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {currentDilemma.scenario}
                  </p>

                  <div className="mt-6 space-y-2.5">
                    {currentDilemma.choices.map((choice, cIdx) => {
                      const isSelected = selectedByDilemma[currentDilemma.id] === choice.id
                      const letter = String.fromCharCode(65 + cIdx)
                      return (
                        <button
                          key={choice.id}
                          type="button"
                          onClick={() =>
                            setSelectedByDilemma((prev) => ({
                              ...prev,
                              [currentDilemma.id]: choice.id,
                            }))
                          }
                          className={`flex w-full items-start gap-3.5 rounded-2xl border p-4 text-left transition ${
                            isSelected
                              ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)] hover:border-[var(--border-accent)] hover:bg-[var(--bg-card-hover)]'
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold ${
                              isSelected
                                ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white'
                                : 'border-[var(--border-subtle)] text-[var(--text-muted)]'
                            }`}
                          >
                            {letter}
                          </span>
                          <span className="text-sm leading-relaxed text-[var(--text-primary)]">
                            {choice.label}
                          </span>
                        </button>
                      )
                    })}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-5">
                    <button
                      type="button"
                      onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                      disabled={boundedIndex === 0}
                      className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] disabled:opacity-40"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      Previous Dilemma
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((prev) => Math.min(activeDilemmas.length - 1, prev + 1))
                      }
                      disabled={boundedIndex >= activeDilemmas.length - 1}
                      className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[var(--accent-primary-strong)] disabled:opacity-40"
                    >
                      Next Dilemma
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.section>
              </AnimatePresence>
            </div>

            {/* Right: Live Simulation Lens + Session Tally */}
            <aside className="space-y-5 lg:sticky lg:top-24 lg:col-span-5">
              <div className="editorial-surface rounded-3xl p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-secondary)]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Live Decision Lens
                </div>

                {activeChoice ? (
                  <div className="mt-4 space-y-4">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        Tendencies Reflected
                      </div>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {activeChoice.reflectedTendencies.map((t) => (
                          <span
                            key={`${t.dimensionId}_${t.direction}`}
                            className="rounded-xl border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] px-3 py-1.5 text-xs text-[var(--text-primary)]"
                          >
                            <strong>{DIMENSIONS_MAP[t.dimensionId].name}:</strong> {t.direction}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        Real-World Trade-Off
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {activeChoice.tradeOffExplanation}
                      </p>
                    </div>

                    <div className="rounded-xl border border-[var(--border-accent)] bg-[var(--bg-subtle)] p-3.5 text-xs italic text-[var(--text-primary)]">
                      Reflect: “{activeChoice.followUpQuestion}”
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    Select any option on the left to inspect its reflected tendencies and
                    trade-offs. Switch between options freely to compare directions!
                  </div>
                )}
              </div>

              <div className="editorial-surface rounded-3xl p-6">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                    Session Tendency Signal
                  </span>
                  <span className="text-[var(--text-muted)]">
                    {exploredInSession}/{limit} explored
                  </span>
                </div>

                {sessionTendencyTally.length === 0 ? (
                  <p className="mt-3 text-xs text-[var(--text-muted)]">
                    As you test dilemmas in this {limit}-dilemma session, your recurring pulls
                    accumulate here.
                  </p>
                ) : (
                  <div className="mt-4 space-y-2.5">
                    {sessionTendencyTally.slice(0, 4).map((item) => (
                      <div
                        key={item.dimensionId}
                        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-2.5"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-[var(--text-primary)]">
                            {item.name}
                          </span>
                          <span
                            className="font-semibold"
                            style={{ color: item.accentHex }}
                          >
                            {item.weight} signal{item.weight === 1 ? '' : 's'}
                          </span>
                        </div>
                        <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                          Latest pull: {item.latestDirection}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </aside>
          </div>
        ) : (
          /* List All View for quick scanning */
          <div className="mt-6 space-y-5">
            {activeDilemmas.map((dilemma, idx) => {
              const activeChoiceId = selectedByDilemma[dilemma.id]
              const choiceObj = dilemma.choices.find((c) => c.id === activeChoiceId)

              return (
                <section key={dilemma.id} className="editorial-surface rounded-3xl p-6 sm:p-7">
                  <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-0.5 text-[11px] font-medium text-[var(--accent-secondary)]">
                    Dilemma {idx + 1} &bull; {dilemma.category}
                  </span>
                  <h2 className="font-display mt-3 text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                    {dilemma.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {dilemma.scenario}
                  </p>

                  <div className="mt-4 space-y-2">
                    {dilemma.choices.map((choice, cIdx) => {
                      const isSelected = activeChoiceId === choice.id
                      const letter = String.fromCharCode(65 + cIdx)
                      return (
                        <button
                          key={choice.id}
                          type="button"
                          onClick={() =>
                            setSelectedByDilemma((prev) => ({
                              ...prev,
                              [dilemma.id]: choice.id,
                            }))
                          }
                          className={`flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                            isSelected
                              ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)] hover:border-[var(--border-accent)]'
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold ${
                              isSelected
                                ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white'
                                : 'border-[var(--border-subtle)] text-[var(--text-muted)]'
                            }`}
                          >
                            {letter}
                          </span>
                          <span className="text-sm text-[var(--text-primary)]">{choice.label}</span>
                        </button>
                      )
                    })}
                  </div>

                  {choiceObj && (
                    <div className="mt-4 rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-elevated)] p-4">
                      <div className="flex flex-wrap gap-2">
                        {choiceObj.reflectedTendencies.map((t) => (
                          <span
                            key={`${t.dimensionId}_${t.direction}`}
                            className="rounded-lg bg-[var(--accent-primary-soft)] px-2.5 py-1 text-xs text-[var(--text-primary)]"
                          >
                            <strong>{DIMENSIONS_MAP[t.dimensionId].name}:</strong> {t.direction}
                          </span>
                        ))}
                      </div>
                      <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                        <strong className="text-[var(--text-primary)]">Trade-off:</strong>{' '}
                        {choiceObj.tradeOffExplanation}
                      </p>
                    </div>
                  )}
                </section>
              )
            })}
          </div>
        )}

        <div className="mt-8 flex flex-wrap justify-between gap-3">
          <button
            type="button"
            onClick={() => navigateTo('intro')}
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-primary-strong)]"
          >
            Take Standard 50-Question Assessment
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => navigateTo('other-perspective')}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-accent)]"
          >
            Open The Other Perspective
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
