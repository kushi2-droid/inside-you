import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  GitCompare,
  RotateCcw,
  Sparkles,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { SessionLimitPicker } from '../components/SessionLimitPicker.tsx'
import { useAssessment } from '../context/useAssessment.ts'
import { DIMENSIONS } from '../data/dimensions.ts'
import { OTHER_PERSPECTIVE_QUESTIONS } from '../data/otherPerspectiveQuestions.ts'
import { calculateOtherPerspectiveSummary } from '../engine/scoring.ts'
import type { ModuleLimit } from '../types/assessment.ts'
import { navigateTo } from '../utils/router.ts'

export function OtherPerspectivePage() {
  const {
    answers: mainAnswers,
    scoring: mainScoring,
    otherPerspectiveAnswers,
    otherPerspectiveLimit,
    selectOtherPerspectiveAnswer,
    setOtherPerspectiveLimit,
    resetOtherPerspective,
  } = useAssessment()

  const [activeIndex, setActiveIndex] = useState(0)
  const [triangulationFilter, setTriangulationFilter] = useState<'all' | 'gaps' | 'aligned'>('all')

  const activeQuestions = useMemo(
    () => OTHER_PERSPECTIVE_QUESTIONS.slice(0, otherPerspectiveLimit),
    [otherPerspectiveLimit],
  )

  const summary = useMemo(
    () =>
      calculateOtherPerspectiveSummary(
        otherPerspectiveAnswers,
        mainAnswers,
        mainScoring,
        activeQuestions,
      ),
    [otherPerspectiveAnswers, mainAnswers, mainScoring, activeQuestions],
  )

  const boundedIndex = Math.min(activeQuestions.length - 1, Math.max(0, activeIndex))
  const currentQuestion = activeQuestions[boundedIndex] ?? activeQuestions[0]
  const selectedId = otherPerspectiveAnswers[currentQuestion.id]
  const progressPct = Math.round((summary.answeredCount / activeQuestions.length) * 100)

  const handleLimitChange = (nextLimit: ModuleLimit) => {
    setOtherPerspectiveLimit(nextLimit)
    if (activeIndex >= nextLimit) {
      setActiveIndex(nextLimit - 1)
    }
  }

  const filteredTriangulationRows = useMemo(() => {
    if (triangulationFilter === 'gaps') {
      return [...summary.triangulationRows].sort(
        (a, b) =>
          Math.abs(b.selfDescriptionScore - b.perceivedByOthersScore) -
          Math.abs(a.selfDescriptionScore - a.perceivedByOthersScore),
      )
    }
    if (triangulationFilter === 'aligned') {
      return [...summary.triangulationRows].sort(
        (a, b) =>
          Math.abs(a.selfDescriptionScore - a.perceivedByOthersScore) -
          Math.abs(b.selfDescriptionScore - b.perceivedByOthersScore),
      )
    }
    return summary.triangulationRows
  }, [summary.triangulationRows, triangulationFilter])

  return (
    <div className="ambient-backdrop">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        {/* Hero with User Uploaded Mirror Artwork */}
        <section className="editorial-surface overflow-hidden rounded-3xl">
          <div className="grid items-stretch lg:grid-cols-12">
            <div className="relative min-h-[240px] overflow-hidden lg:col-span-5 lg:min-h-[320px]">
              <img
                src="./other-perspective.jpg"
                alt="Figure standing before luminous reflective mirrors symbolizing multiple perspectives"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-slate-950/45" />
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-9 lg:col-span-7">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-primary)]">
                <Eye className="h-3.5 w-3.5" />
                Dual-Perspective Mirror Studio
              </div>
              <h1 className="font-display mt-3 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                The Other Perspective
              </h1>
              <p className="mt-1 text-sm font-medium text-[var(--accent-secondary)]">
                What might someone who knows you notice about you?
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                Choose your preferred prompt count (5, 10, 15, or 20—compact compared to the
                standard 50-question assessment) and answer from the eyes of someone who knows you
                well. Compare how you see yourself, how you think others read you, and what your
                situational assessment patterns suggest.
              </p>

              <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                <SessionLimitPicker
                  value={otherPerspectiveLimit}
                  onChange={handleLimitChange}
                  unitLabel="prompt"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Two-Column Studio: Question Prompt + Live Perceived Preview */}
        <div className="mt-8 grid items-start gap-6 lg:grid-cols-12">
          <section className="editorial-surface rounded-3xl p-6 sm:p-8 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                <span className="font-display font-semibold text-[var(--text-primary)]">
                  Prompt {currentQuestion.order} of {activeQuestions.length}
                </span>
                <span>&bull;</span>
                <span>
                  {summary.answeredCount}/{activeQuestions.length} answered ({progressPct}%)
                </span>
              </div>

              {summary.answeredCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    resetOtherPerspective()
                    setActiveIndex(0)
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-2.5 py-1 text-xs text-[var(--text-muted)] transition hover:border-rose-500/40 hover:text-rose-400"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset Answers
                </button>
              )}
            </div>

            {/* Progress Bar */}
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            {/* Step Pill Navigator */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {activeQuestions.map((q, idx) => {
                const answered = Boolean(otherPerspectiveAnswers[q.id])
                const active = idx === boundedIndex
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Perspective prompt ${q.order}`}
                    className={`flex h-7 min-w-[28px] items-center justify-center rounded-lg px-2 text-xs font-semibold transition ${
                      active
                        ? 'bg-[var(--accent-primary)] text-white'
                        : answered
                          ? 'border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] text-[var(--text-primary)]'
                          : 'border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-muted)]'
                    }`}
                  >
                    {q.order}
                  </button>
                )
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestion.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="mt-6"
              >
                <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-0.5 text-[11px] text-[var(--text-muted)]">
                  {currentQuestion.context}
                </span>
                <h2 className="font-display mt-3 text-lg font-semibold leading-snug text-[var(--text-primary)] sm:text-xl">
                  {currentQuestion.text}
                </h2>

                <div className="mt-5 space-y-3">
                  {currentQuestion.choices.map((choice, idx) => {
                    const isSelected = selectedId === choice.id
                    const letter = String.fromCharCode(65 + idx)
                    return (
                      <button
                        key={choice.id}
                        type="button"
                        onClick={() => selectOtherPerspectiveAnswer(currentQuestion.id, choice.id)}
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
                          {isSelected ? <Check className="h-3.5 w-3.5" /> : letter}
                        </span>
                        <span className="text-sm leading-relaxed text-[var(--text-primary)]">
                          {choice.label}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-5">
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                disabled={boundedIndex === 0}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] disabled:opacity-40"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Previous
              </button>

              {boundedIndex < activeQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => Math.min(activeQuestions.length - 1, prev + 1))
                  }
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[var(--accent-primary-strong)]"
                >
                  Next Prompt
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <span className="text-xs font-medium text-[var(--accent-secondary)]">
                  {summary.isComplete
                    ? 'Three-way mirror ready below'
                    : `${activeQuestions.length - summary.answeredCount} prompt(s) left`}
                </span>
              )}
            </div>
          </section>

          {/* Right Live Perceived-Profile Preview Sidebar */}
          <aside className="editorial-surface space-y-4 rounded-3xl p-6 lg:sticky lg:top-24 lg:col-span-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-secondary)]">
                Live Mirror Signal
              </span>
              <span className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-muted)]">
                {summary.answeredCount}/{otherPerspectiveLimit}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              Expected outward impression updates live as you complete your chosen{' '}
              {otherPerspectiveLimit}-prompt session.
            </p>

            <div className="space-y-2.5 pt-1">
              {DIMENSIONS.map((dim) => {
                const covered = summary.coveredDimensions[dim.id]
                const score = summary.perceivedScores[dim.id]
                return (
                  <div key={dim.id}>
                    <div className="flex justify-between text-[11px]">
                      <span className="text-[var(--text-secondary)]">{dim.shortName}</span>
                      <span className="font-semibold text-[var(--text-primary)]">
                        {covered ? `${score}/100` : 'Pending'}
                      </span>
                    </div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: covered ? `${score}%` : '0%',
                          backgroundColor: dim.accentHex,
                        }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>

            {otherPerspectiveLimit < 20 && summary.isComplete && (
              <button
                type="button"
                onClick={() => handleLimitChange(20)}
                className="mt-2 w-full rounded-xl border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] px-3.5 py-2.5 text-xs font-semibold text-[var(--accent-primary)] transition hover:opacity-90"
              >
                Deepen to 20 Prompts (Keep Answers)
              </button>
            )}
          </aside>
        </div>

        {/* Three-Way Triangulation Comparison */}
        {summary.isComplete && (
          <section className="editorial-surface mt-8 rounded-3xl p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-secondary)]">
                  <GitCompare className="h-4 w-4" />
                  Three-Way Perspective Triangulation ({otherPerspectiveLimit}-Prompt Lens)
                </div>
                <h2 className="font-display mt-1 text-xl font-bold text-[var(--text-primary)]">
                  Self-Description vs. Expected Impression vs. Situational Habits
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {mainScoring.canGenerateReport && (
                  <div className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-1">
                    {(
                      [
                        ['all', 'All 8'],
                        ['gaps', 'Widest Gaps'],
                        ['aligned', 'Closest Matches'],
                      ] as const
                    ).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setTriangulationFilter(key)}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                          triangulationFilter === key
                            ? 'bg-[var(--accent-primary)] text-white'
                            : 'text-[var(--text-secondary)]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                )}

                {mainScoring.canGenerateReport && (
                  <button
                    type="button"
                    onClick={() => navigateTo('results')}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-accent)]"
                  >
                    Back to Full Report
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {!mainScoring.canGenerateReport ? (
              <div className="mt-5 rounded-2xl border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] p-5">
                <p className="text-sm text-[var(--text-primary)]">
                  Your {otherPerspectiveLimit} “Other Perspective” answers are saved! Complete the
                  standard 50-question assessment to unlock the full 3-way comparison between your
                  self-view, expected outward impression, and situational patterns.
                </p>
                <button
                  type="button"
                  onClick={() => navigateTo('intro')}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-xs font-semibold text-white"
                >
                  Start 50-Question Assessment
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <>
                <div className="mt-4 rounded-xl border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] px-4 py-3 text-xs leading-relaxed text-[var(--text-primary)]">
                  <strong>Important perspective boundary:</strong> “How you think others see you”
                  reflects your <em>expected social impression</em>—not verified feedback from
                  other people. Use gaps here as prompts for curiosity or direct conversation.
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {summary.headlineObservation}
                </p>

                <div className="mt-4 space-y-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                    <Sparkles className="h-3.5 w-3.5" />
                    Perspective Gap Observations
                  </div>
                  {summary.blindSideObservations.map((obs) => (
                    <p key={obs} className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      &bull; {obs}
                    </p>
                  ))}
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {filteredTriangulationRows.map((row) => (
                    <div
                      key={row.dimensionId}
                      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4.5"
                    >
                      <h3 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                        {row.dimensionName}
                      </h3>

                      <div className="mt-3 space-y-2 text-xs">
                        <div>
                          <div className="flex justify-between text-[var(--text-secondary)]">
                            <span>How you describe yourself</span>
                            <span className="font-semibold text-[var(--text-primary)]">
                              {row.selfDescriptionScore}
                            </span>
                          </div>
                          <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-canvas)]">
                            <div
                              className="h-full rounded-full bg-[var(--accent-primary)]"
                              style={{ width: `${row.selfDescriptionScore}%` }}
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-[var(--text-secondary)]">
                            <span>How you think others see you</span>
                            <span className="font-semibold text-[var(--text-primary)]">
                              {row.perceivedByOthersScore}
                            </span>
                          </div>
                          <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-canvas)]">
                            <div
                              className="h-full rounded-full bg-[var(--accent-secondary)]"
                              style={{ width: `${row.perceivedByOthersScore}%` }}
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-[var(--text-secondary)]">
                            <span>What scenario responses suggest</span>
                            <span className="font-semibold text-[var(--text-primary)]">
                              {row.situationalBehaviourScore}
                            </span>
                          </div>
                          <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-canvas)]">
                            <div
                              className="h-full rounded-full bg-amber-400/85"
                              style={{ width: `${row.situationalBehaviourScore}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                        {row.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </section>
        )}
      </div>
    </div>
  )
}
