import {
  AlertCircle,
  ArrowRight,
  BookmarkCheck,
  BookmarkPlus,
  Check,
  Compass,
  Copy,
  Download,
  Eye,
  Flame,
  GitCompare,
  Info,
  Layers,
  Printer,
  RotateCcw,
  Scale,
  Share2,
  ShieldAlert,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import { lazy, Suspense, useMemo, useState } from 'react'
import {
  CompareProfilesPanel,
  type ActiveComparisonState,
} from '../components/CompareProfilesPanel.tsx'
import { ConfirmModal } from '../components/ConfirmModal.tsx'
import { ContextLensSection } from '../components/ContextLensSection.tsx'
import { EvidenceBadgeList } from '../components/EvidenceBadgeList.tsx'
import { PersonalityIdentityCard } from '../components/PersonalityIdentityCard.tsx'
import { ReflectionJournalSection } from '../components/ReflectionJournalSection.tsx'
import { UserDashboardSection } from '../components/UserDashboardSection.tsx'
import { useAssessment } from '../context/useAssessment.ts'
import { DIMENSIONS } from '../data/dimensions.ts'
import { ASSESSMENT_QUESTIONS } from '../data/questions.ts'
import { generatePersonalizedReport } from '../engine/interpretation.ts'
import type { AssessmentScoringResult, ScoreBand } from '../types/assessment.ts'
import { downloadReportFile } from '../utils/exportReport.ts'
import { navigateTo } from '../utils/router.ts'
import {
  buildScoringResultFromAggregateScores,
  buildShareUrl,
  decodeShareToken,
} from '../utils/share.ts'

const DimensionRadarChart = lazy(() =>
  import('../components/DimensionRadarChart.tsx').then((mod) => ({
    default: mod.DimensionRadarChart,
  })),
)

interface ResultsPageProps {
  query: URLSearchParams
}

const BAND_LABELS: Record<ScoreBand, string> = {
  higher: 'Pronounced higher pole',
  moderate: 'Balanced middle range',
  lower: 'Pronounced grounded pole',
}

const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'] as const

export function ResultsPage({ query }: ResultsPageProps) {
  const {
    answers: liveAnswers,
    completedAt,
    scoring: liveScoring,
    totalQuestions,
    savedSnapshots,
    journal,
    theme,
    setCurrentIndex,
    restartAssessment,
    saveSnapshot,
  } = useAssessment()

  const [confirmRestartOpen, setConfirmRestartOpen] = useState(false)
  const [shareOpen, setShareOpen] = useState(false)
  const [copiedShare, setCopiedShare] = useState(false)
  const [savedToast, setSavedToast] = useState(false)
  const [activeComparison, setActiveComparison] = useState<ActiveComparisonState | null>(null)

  const shareParam = query.get('share')
  const snapshotParam = query.get('snapshot')

  const resolvedContext = useMemo<{
    mode: 'live' | 'shared' | 'snapshot' | 'invalid-share' | 'incomplete'
    scoring: AssessmentScoringResult | null
    answers: Record<string, string>
    dateIso?: string
  }>(() => {
    if (shareParam) {
      const decoded = decodeShareToken(shareParam)
      if (!decoded) {
        return { mode: 'invalid-share', scoring: null, answers: {} }
      }
      return {
        mode: 'shared',
        scoring: buildScoringResultFromAggregateScores(decoded),
        answers: {},
      }
    }

    if (snapshotParam) {
      const match = savedSnapshots.find((s) => s.id === snapshotParam)
      if (match) {
        return {
          mode: 'snapshot',
          scoring: buildScoringResultFromAggregateScores(match.scores),
          answers: {},
          dateIso: match.createdAt,
        }
      }
    }

    if (!liveScoring.canGenerateReport) {
      return { mode: 'incomplete', scoring: liveScoring, answers: liveAnswers }
    }

    return {
      mode: 'live',
      scoring: liveScoring,
      answers: liveAnswers,
      dateIso: completedAt,
    }
  }, [shareParam, snapshotParam, savedSnapshots, liveScoring, liveAnswers, completedAt])

  const report = useMemo(() => {
    if (
      !resolvedContext.scoring ||
      resolvedContext.mode === 'invalid-share' ||
      resolvedContext.mode === 'incomplete'
    ) {
      return null
    }
    return generatePersonalizedReport(
      resolvedContext.scoring,
      resolvedContext.answers,
      ASSESSMENT_QUESTIONS,
      resolvedContext.dateIso,
    )
  }, [resolvedContext])

  if (resolvedContext.mode === 'invalid-share') {
    return (
      <div className="ambient-backdrop">
        <div className="mx-auto max-w-xl px-4 py-16 sm:px-6">
          <div className="editorial-surface rounded-3xl p-8 text-center sm:p-10">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--tone-danger)]/40 bg-[var(--tone-danger-soft)] text-[var(--tone-danger)]">
              <AlertCircle className="h-6 w-6" />
            </div>
            <h1 className="font-display mt-5 text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
              Invalid Shared Summary Link
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              This summary link appears incomplete or malformed. Return home or explore the
              assessment directly in your browser.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => navigateTo('intro')}
                className="btn-luxury-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold tracking-wide"
              >
                Begin Your Own Assessment
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigateTo('landing')}
                className="btn-luxury-secondary rounded-full px-5 py-3 text-xs font-semibold"
              >
                Back Home
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (resolvedContext.mode === 'incomplete' || !resolvedContext.scoring || !report) {
    const answered = liveScoring.completeness.answeredCount
    const firstMissing = liveScoring.completeness.missingQuestionOrders[0] ?? 1
    return (
      <div className="ambient-backdrop">
        <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
          <div className="editorial-surface rounded-[2rem] border border-[var(--border-accent)] p-8 sm:p-11">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
              <Compass className="h-6 w-6" />
            </div>
            <h1 className="font-display mt-5 text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
              {answered === 0
                ? 'No Completed Dossier Yet'
                : 'Your Exploration Is Still In Progress'}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {answered === 0
                ? 'Complete the 50-question assessment to unlock your eight-dimension portrait, radar geometry, and personal psychological monograph.'
                : `You have answered ${answered} of ${totalQuestions} prompts (${liveScoring.completeness.percentage}%). INSIDE YOU synthesizes final reports strictly once all 50 prompts are completed.`}
            </p>

            <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4.5">
              <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
                <span>Completion Progress</span>
                <span className="font-mono-num font-semibold text-[var(--text-primary)]">
                  {answered} / {totalQuestions}
                </span>
              </div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-canvas)]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)]"
                  style={{ width: `${liveScoring.completeness.percentage}%` }}
                />
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  if (answered === 0) {
                    navigateTo('intro')
                  } else {
                    setCurrentIndex(firstMissing - 1)
                    navigateTo('assessment')
                  }
                }}
                className="btn-luxury-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold tracking-wide sm:text-sm"
              >
                {answered === 0 ? 'Begin Assessment' : `Continue at Prompt ${firstMissing}`}
                <ArrowRight className="h-4 w-4" />
              </button>
              {savedSnapshots.length > 0 && (
                <button
                  type="button"
                  onClick={() => navigateTo('privacy')}
                  className="btn-luxury-secondary rounded-full px-5 py-3 text-xs font-semibold"
                >
                  View Saved Snapshots ({savedSnapshots.length})
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

  const activeScoring = resolvedContext.scoring
  const isSharedOrSnapshot = resolvedContext.mode === 'shared' || resolvedContext.mode === 'snapshot'

  const shareUrl = buildShareUrl(activeScoring)

  const handleCopyShareUrl = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopiedShare(true)
      setTimeout(() => setCopiedShare(false), 3000)
    } catch {
      // Fallback handled visually by read-only input below
    }
  }

  const handleSaveSnapshot = () => {
    saveSnapshot(activeScoring, report)
    setSavedToast(true)
    setTimeout(() => setSavedToast(false), 3500)
  }

  const handleSaveAndRetake = () => {
    saveSnapshot(activeScoring, report)
    restartAssessment()
    navigateTo('assessment')
  }

  const handleConfirmRestart = () => {
    restartAssessment()
    setConfirmRestartOpen(false)
    navigateTo('assessment')
  }

  return (
    <div className="ambient-backdrop">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        {/* Shared / Snapshot Banner */}
        {resolvedContext.mode === 'shared' && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] px-5 py-3.5 text-xs text-[var(--text-primary)]">
            <div className="flex items-center gap-2.5">
              <Info className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
              <span>
                <strong>Shared Summary View:</strong> Synthesized strictly from eight aggregate
                dimension scores. No raw question answers or private notes were shared.
              </span>
            </div>
            <button
              type="button"
              onClick={() => navigateTo('intro')}
              className="no-print font-semibold text-[var(--accent-primary)] underline-offset-4 hover:underline"
            >
              Take your own assessment
            </button>
          </div>
        )}

        {resolvedContext.mode === 'snapshot' && resolvedContext.dateIso && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-3.5 text-xs text-[var(--text-secondary)]">
            <span>
              Viewing locally archived monograph snapshot from{' '}
              <strong className="font-mono-num text-[var(--text-primary)]">
                {new Date(resolvedContext.dateIso).toLocaleString()}
              </strong>
            </span>
            {liveScoring.canGenerateReport && (
              <button
                type="button"
                onClick={() => navigateTo('results')}
                className="no-print font-semibold text-[var(--accent-primary)] underline-offset-4 hover:underline"
              >
                Return to active session report
              </button>
            )}
          </div>
        )}

        {/* A. PERSONAL DOSSIER COVER: ARCHETYPE & SYNTHESIS */}
        <section className="editorial-elevated print-break-avoid rounded-[2rem] border border-[var(--border-accent)] p-6 sm:p-11">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
            <div className="max-w-2xl">
              <div className="atelier-label inline-flex items-center gap-2 text-[var(--accent-primary)]">
                <Sparkles className="h-3.5 w-3.5" />
                Personal Psychological Dossier &bull; {report.identityCard.assessmentDate}
              </div>

              <h1 className="font-display mt-4 text-3xl font-semibold leading-[1.08] text-[var(--text-primary)] sm:text-5xl">
                {report.archetypeTitle}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                {report.archetypeSubtitle}
              </p>
            </div>

            <div className="no-print flex flex-wrap gap-2 lg:max-w-sm lg:justify-end">
              {!isSharedOrSnapshot && (
                <button
                  type="button"
                  onClick={handleSaveSnapshot}
                  className="btn-luxury-secondary inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
                >
                  {savedToast ? (
                    <>
                      <BookmarkCheck className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                      Saved Locally
                    </>
                  ) : (
                    <>
                      <BookmarkPlus className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                      Save Report
                    </>
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={() =>
                  downloadReportFile(
                    activeScoring,
                    report,
                    isSharedOrSnapshot ? {} : journal.notes,
                  )
                }
                className="btn-luxury-secondary inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
              >
                <Download className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                Download (.md)
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="btn-luxury-secondary inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
              >
                <Printer className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                Print / PDF
              </button>

              <button
                type="button"
                onClick={() => setShareOpen((prev) => !prev)}
                className="btn-luxury-secondary inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
              >
                <Share2 className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                Share Summary
              </button>

              <button
                type="button"
                onClick={() => setConfirmRestartOpen(true)}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-2 text-xs font-semibold text-[var(--text-secondary)] transition hover:border-[var(--tone-danger)] hover:text-[var(--tone-danger)]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Retake
              </button>
            </div>
          </div>

          {shareOpen && (
            <div className="no-print mt-6 rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-inset)] p-5">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    Opt-In Summary Share Link
                  </h2>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    Encodes strictly your eight numeric dimension scores (0–100). Raw answers and
                    private reflections are never included.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyShareUrl}
                  className="btn-luxury-primary inline-flex shrink-0 items-center gap-1.5 rounded-full px-4.5 py-2 text-xs font-semibold"
                >
                  {copiedShare ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Copied Link
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Share Link
                    </>
                  )}
                </button>
              </div>
              <input
                type="text"
                readOnly
                value={shareUrl}
                aria-label="Shareable summary link"
                onFocus={(e) => e.currentTarget.select()}
                className="font-mono-num mt-3 w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2 text-xs text-[var(--text-secondary)]"
              />
            </div>
          )}

          {/* Overall Synthesis + Redesigned Constellation Radar */}
          <div className="mt-9 grid items-center gap-8 border-t border-[var(--border-subtle)] pt-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                Portrait Synthesis
              </h2>
              {report.overallSummary.split('\n\n').map((paragraph, index) => (
                <p
                  key={index}
                  className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]"
                >
                  {paragraph}
                </p>
              ))}

              <div className="pt-3">
                <h3 className="atelier-label text-[var(--text-muted)]">Dominant Anchors</h3>
                <ul className="mt-3 space-y-2.5">
                  {report.dominantTendencies.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-3 sm:p-6 lg:col-span-6">
              <div className="mb-1 flex items-center justify-between px-2 text-[11px] text-[var(--text-muted)]">
                <span className="atelier-label text-[var(--text-muted)]">8-Axis Radar</span>
                <span className="font-mono-num">0–100 Index</span>
              </div>
              <Suspense
                fallback={
                  <div className="flex h-[300px] items-center justify-center text-xs text-[var(--text-muted)] sm:h-[380px]">
                    Composing chart...
                  </div>
                }
              >
                <DimensionRadarChart
                  scoring={activeScoring}
                  theme={theme}
                  comparisonScoring={activeComparison?.scoring}
                  comparisonLabel={activeComparison?.label}
                />
              </Suspense>
            </div>
          </div>
        </section>

        {/* B. IDENTITY PLATE */}
        <PersonalityIdentityCard card={report.identityCard} shareUrl={shareUrl} />

        {/* C. MEASUREMENT RIGOR, COMPLETENESS & LIMITATIONS */}
        <section className="mt-7 space-y-4 print-break-avoid">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="editorial-surface rounded-2xl p-5">
              <div className="atelier-label text-[var(--text-muted)]">Response Completeness</div>
              <div className="font-mono-num mt-2 flex items-baseline gap-2 text-2xl font-semibold text-[var(--text-primary)]">
                {activeScoring.completeness.percentage}%
                <span className="text-xs font-normal text-[var(--text-secondary)]">
                  ({activeScoring.completeness.answeredCount}/
                  {activeScoring.completeness.totalQuestions})
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                All eight dimensions received full item coverage without missing responses.
              </p>
            </div>

            <div className="editorial-surface rounded-2xl p-5">
              <div className="atelier-label text-[var(--text-muted)]">Internal Consistency</div>
              <div className="mt-2 flex items-baseline gap-2.5">
                <span className="font-mono-num text-2xl font-semibold text-[var(--text-primary)]">
                  {activeScoring.consistency.pairsEvaluated > 0
                    ? `${activeScoring.consistency.score}%`
                    : 'Summary'}
                </span>
                <span className="text-xs font-medium text-[var(--accent-secondary)]">
                  {activeScoring.consistency.label}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {activeScoring.consistency.explanation}
              </p>
            </div>

            <div className="editorial-surface rounded-2xl p-5">
              <div className="atelier-label text-[var(--text-muted)]">Interpretive Basis</div>
              <div className="font-display mt-2 text-2xl font-semibold text-[var(--text-primary)]">
                {activeScoring.measurementConfidence.label}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {activeScoring.measurementConfidence.explanation}
              </p>
            </div>
          </div>

          <div className="editorial-surface rounded-2xl px-5 py-4 text-xs leading-relaxed text-[var(--text-secondary)]">
            <strong className="text-[var(--text-primary)]">Methodological Scope:</strong>{' '}
            {report.limitationsSummary}
          </div>
        </section>

        {/* D. SELF VS BEHAVIOUR ANALYSIS */}
        {report.selfVsBehaviour.length > 0 && (
          <section className="editorial-surface print-break-avoid mt-7 rounded-3xl p-6 sm:p-8">
            <div className="atelier-label flex items-center gap-2 text-[var(--accent-secondary)]">
              <Scale className="h-3.5 w-3.5" />
              Self-View vs. Situational Tendencies
            </div>
            <h2 className="font-display mt-2 text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
              Self vs. Behaviour Analysis
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
              Compares your direct self-descriptions against choices inside everyday dilemmas.
              Differences point cleanly to domain flexibility rather than contradiction or inaccuracy.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {report.selfVsBehaviour.slice(0, 4).map((item) => (
                <div
                  key={item.dimensionId}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                      {item.dimensionName}
                    </h3>
                    <span
                      className={`rounded-full border px-3 py-0.5 text-[11px] font-medium ${
                        item.relation === 'aligned'
                          ? 'border-[var(--accent-secondary)]/35 bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]'
                          : 'border-[var(--border-accent)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                      }`}
                    >
                      {item.relation === 'aligned' ? 'Closely Aligned' : `${item.gap}-pt Gap`}
                    </span>
                  </div>

                  <div className="mt-3.5 space-y-2.5 text-xs">
                    <div>
                      <div className="flex justify-between text-[var(--text-secondary)]">
                        <span>Direct Self-Description</span>
                        <span className="font-mono-num font-semibold text-[var(--text-primary)]">
                          {item.selfDescriptionScore}/100
                        </span>
                      </div>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-canvas)]">
                        <div
                          className="h-full rounded-full bg-[var(--accent-primary)]"
                          style={{ width: `${item.selfDescriptionScore}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-[var(--text-secondary)]">
                        <span>Situational Scenario Choices</span>
                        <span className="font-mono-num font-semibold text-[var(--text-primary)]">
                          {item.situationalScore}/100
                        </span>
                      </div>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-canvas)]">
                        <div
                          className="h-full rounded-full bg-[var(--accent-secondary)]"
                          style={{ width: `${item.situationalScore}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.explanation}
                  </p>

                  <EvidenceBadgeList
                    evidence={[...item.selfEvidence, ...item.situationalEvidence].slice(0, 3)}
                    answers={resolvedContext.answers}
                    readOnly={isSharedOrSnapshot}
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* E. INTERNAL TENSIONS & PARADOXES */}
        <section className="editorial-surface print-break-avoid mt-7 rounded-3xl p-6 sm:p-8">
          <div className="atelier-label flex items-center gap-2 text-[var(--accent-primary)]">
            <GitCompare className="h-3.5 w-3.5" />
            Internal Tensions &amp; Dual Pulls
          </div>
          <h2 className="font-display mt-2 text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
            Apparent Paradoxes That Naturally Coexist
          </h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Living personalities carry competing pulls at once. Different demands call forward
            different facets cleanly rather than contradicting who you are.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {report.paradoxes.map((paradox) => (
              <div
                key={paradox.id}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-5"
              >
                <div className="atelier-label text-[var(--accent-secondary)]">
                  {paradox.axesLabel}
                </div>
                <h3 className="font-display mt-1.5 text-xl font-semibold text-[var(--text-primary)]">
                  {paradox.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {paradox.explanation}
                </p>
                <p className="mt-3 rounded-2xl border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] p-3.5 text-xs leading-relaxed text-[var(--text-primary)]">
                  {paradox.coexistenceNote}
                </p>
                <EvidenceBadgeList
                  evidence={paradox.evidence}
                  answers={resolvedContext.answers}
                  readOnly={isSharedOrSnapshot}
                />
              </div>
            ))}
          </div>
        </section>

        {/* F & G: HIDDEN PATTERNS & THE UNCOMFORTABLE TRUTH */}
        <section className="mt-7 grid gap-6 lg:grid-cols-2">
          <div className="editorial-surface print-break-avoid rounded-3xl p-6 sm:p-8">
            <div className="atelier-label flex items-center gap-2 text-[var(--accent-secondary)]">
              <Layers className="h-3.5 w-3.5" />
              Transparent Multi-Axis Rules
            </div>
            <h2 className="font-display mt-2 text-2xl font-semibold text-[var(--text-primary)]">
              Hidden Pattern Detection
            </h2>
            <div className="mt-5 space-y-4">
              {report.hiddenPatterns.map((hp) => (
                <div
                  key={hp.id}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4.5"
                >
                  <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    {hp.title}
                  </h3>
                  <div className="mt-1 font-mono-num text-[11px] font-medium text-[var(--accent-primary)]">
                    Rule: {hp.ruleExpression}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {hp.insight}
                  </p>
                  <EvidenceBadgeList
                    evidence={hp.evidence}
                    answers={resolvedContext.answers}
                    readOnly={isSharedOrSnapshot}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="editorial-surface print-break-avoid rounded-3xl p-6 sm:p-8">
            <div className="atelier-label flex items-center gap-2 text-[var(--tone-caution)]">
              <Flame className="h-3.5 w-3.5" />
              Candid Self-Check
            </div>
            <h2 className="font-display mt-2 text-2xl font-semibold text-[var(--text-primary)]">
              The Uncomfortable Truth
            </h2>
            <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
              Direct, respectful observations anchored strictly in your responses—never judgmental
              labels.
            </p>
            <div className="mt-5 space-y-4">
              {report.uncomfortableTruths.length === 0 ? (
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  No pronounced behavioral friction pattern met strict evidence thresholds here.
                  Explore <strong>Potential Blind Spots</strong> below for contextual trait
                  trade-offs.
                </div>
              ) : (
                report.uncomfortableTruths.map((truth) => (
                  <div
                    key={truth.id}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4.5"
                  >
                    <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                      {truth.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {truth.observation}
                    </p>
                    <p className="mt-2 text-xs font-medium text-[var(--accent-secondary)]">
                      Constructive shift: {truth.reframe}
                    </p>
                    <EvidenceBadgeList
                      evidence={truth.evidence}
                      answers={resolvedContext.answers}
                      readOnly={isSharedOrSnapshot}
                    />
                  </div>
                ))
              )}
            </div>
          </div>
        </section>

        {/* H. LAUNCH CARDS: OTHER PERSPECTIVE, SIMULATOR & CHARACTER MIRROR */}
        <section className="no-print mt-7 grid gap-6 lg:grid-cols-2">
          <div className="editorial-surface overflow-hidden rounded-3xl">
            <div className="grid h-full sm:grid-cols-12">
              <div className="relative min-h-[170px] sm:col-span-5">
                <img
                  src="./other-perspective.jpg"
                  alt="Reflective mirrors representing outward social view"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              </div>
              <div className="flex flex-col justify-between p-6 sm:col-span-7">
                <div>
                  <div className="atelier-label flex items-center gap-1.5 text-[var(--accent-secondary)]">
                    <Eye className="h-3.5 w-3.5" />
                    Other Perspective
                  </div>
                  <h2 className="font-display mt-2 text-xl font-semibold text-[var(--text-primary)]">
                    What might someone who knows you notice?
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    Triangulate self-description against expected outward impressions across 5, 10,
                    15, or 20 prompts.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigateTo('other-perspective')}
                  className="btn-luxury-primary mt-5 inline-flex w-fit items-center gap-1.5 rounded-full px-4.5 py-2 text-xs font-semibold"
                >
                  Open Studio
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="editorial-surface flex flex-col justify-between rounded-3xl p-6 sm:p-7">
            <div>
              <div className="atelier-label flex items-center gap-1.5 text-[var(--accent-primary)]">
                <Compass className="h-3.5 w-3.5" />
                Interactive Lab
              </div>
              <h2 className="font-display mt-2 text-xl font-semibold text-[var(--text-primary)]">
                Decision Simulator
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                Explore how choices inside everyday dilemmas pull across differing dimensions—without
                modifying your scored report.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigateTo('simulator')}
              className="btn-luxury-accent mt-5 inline-flex w-fit items-center gap-1.5 rounded-full px-4.5 py-2 text-xs font-semibold"
            >
              Launch Simulator
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </section>

        <section className="no-print mt-6">
          <div className="editorial-elevated rounded-3xl border border-[var(--border-accent)] p-6 sm:p-7">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <div className="atelier-label flex items-center gap-1.5 text-[var(--accent-primary)]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Character Mirror &bull; Visual Library
                </div>
                <h2 className="font-display mt-2 text-2xl font-semibold text-[var(--text-primary)]">
                  Which fictional world reflects your personality?
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  Compare your eight dimension patterns against curated portraits from cinema,
                  superhero comics, and classical Hindu mythology.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigateTo('character-mirror')}
                className="btn-luxury-primary inline-flex w-fit shrink-0 items-center gap-2 rounded-full px-5.5 py-2.5 text-xs font-semibold"
              >
                Open Character Mirror
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* I. EVOLUTION & J. CONTEXT LENS */}
        <CompareProfilesPanel
          primaryScoring={activeScoring}
          savedSnapshots={savedSnapshots}
          activeComparison={activeComparison}
          onSelectComparison={setActiveComparison}
          onSaveAndRetake={!isSharedOrSnapshot ? handleSaveAndRetake : undefined}
        />

        <ContextLensSection scoring={activeScoring} />

        {/* K. INDIVIDUAL DIMENSION BREAKDOWN */}
        <section className="mt-12">
          <div className="mb-6 flex flex-col justify-between gap-2 border-b border-[var(--border-subtle)] pb-4 sm:flex-row sm:items-end">
            <div>
              <span className="atelier-label text-[var(--accent-primary)]">
                Dimension Breakdown
              </span>
              <h2 className="font-display mt-1.5 text-3xl font-semibold text-[var(--text-primary)]">
                Your Eight Personality Dimensions
              </h2>
            </div>
            <span className="text-xs text-[var(--text-muted)]">
              Tendencies map behavioral direction—not better or worse worth
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {DIMENSIONS.map((dim, idx) => {
              const scoreObj = activeScoring.dimensions[dim.id]
              const narrative = report.dimensionNarratives[dim.id]

              return (
                <article
                  key={dim.id}
                  className="editorial-surface print-break-avoid flex flex-col rounded-3xl p-6 sm:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-mono-num text-[11px] font-medium text-[var(--text-muted)]">
                        AXIS {ROMAN_NUMERALS[idx]}
                      </div>
                      <h3 className="font-display mt-1 text-2xl font-semibold text-[var(--text-primary)]">
                        {dim.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-[var(--accent-primary)]">
                        {narrative.headline}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="font-mono-num text-2xl font-semibold text-[var(--text-primary)]">
                        {scoreObj.score}
                      </span>
                      <span className="font-mono-num text-xs text-[var(--text-muted)]">/100</span>
                    </div>
                  </div>

                  <div className="mt-5">
                    <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                      <span>{dim.lowPoleLabel}</span>
                      <span>{dim.highPoleLabel}</span>
                    </div>
                    <div className="relative mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[var(--bg-inset)]">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${scoreObj.score}%`,
                          backgroundColor: dim.accentHex,
                        }}
                      />
                    </div>
                    <div className="mt-1.5 text-[11px] text-[var(--text-muted)]">
                      {BAND_LABELS[scoreObj.band]}
                    </div>
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-[var(--text-muted)]">
                    <strong className="text-[var(--text-secondary)]">Scope:</strong> {dim.summary}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {narrative.interpretation}
                  </p>

                  <div className="mt-4 border-t border-[var(--border-subtle)] pt-4">
                    <div className="atelier-label text-[var(--text-muted)]">
                      Supporting Tendencies
                    </div>
                    <ul className="mt-2.5 space-y-1.5">
                      {narrative.supportingPatterns.map((cue) => (
                        <li
                          key={cue}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]"
                        >
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: dim.accentHex }}
                          />
                          <span>{cue}</span>
                        </li>
                      ))}
                    </ul>

                    <EvidenceBadgeList
                      evidence={narrative.evidence}
                      answers={resolvedContext.answers}
                      readOnly={isSharedOrSnapshot}
                    />
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        {/* L. STRENGTHS & BLIND SPOTS */}
        <section className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="editorial-surface print-break-avoid rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-2.5">
              <TrendingUp className="h-5 w-5 text-[var(--accent-secondary)]" />
              <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                Strengths &amp; Supporting Tendencies
              </h2>
            </div>
            <div className="mt-5 space-y-4">
              {report.strengths.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4.5"
                >
                  <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.detail}
                  </p>
                  <EvidenceBadgeList
                    evidence={item.evidence}
                    answers={resolvedContext.answers}
                    readOnly={isSharedOrSnapshot}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="editorial-surface print-break-avoid rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-2.5">
              <Compass className="h-5 w-5 text-[var(--accent-primary)]" />
              <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                Potential Blind Spots
              </h2>
            </div>
            <div className="mt-5 space-y-4">
              {report.blindSpots.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4.5"
                >
                  <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.detail}
                  </p>
                  <EvidenceBadgeList
                    evidence={item.evidence}
                    answers={resolvedContext.answers}
                    readOnly={isSharedOrSnapshot}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* M. THE REFLECTION ROOM */}
        <ReflectionJournalSection
          prompts={report.reflectionRoomPrompts}
          answers={resolvedContext.answers}
          readOnly={isSharedOrSnapshot}
        />

        {/* M2. USER DASHBOARD PROFILE FROM REFLECTIONS & WORKSPACE RESET */}
        {!isSharedOrSnapshot && <UserDashboardSection mode="results" report={report} />}

        {/* N. DISCLAIMER */}
        <section className="editorial-surface print-break-avoid mt-7 rounded-2xl p-6">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[var(--text-muted)]" />
            <div className="text-xs leading-relaxed text-[var(--text-secondary)]">
              <strong className="text-[var(--text-primary)]">Self-Reflection Disclaimer:</strong>{' '}
              {report.disclaimer}{' '}
              <span className="no-print">
                Explore methodology on{' '}
                <button
                  type="button"
                  onClick={() => navigateTo('about')}
                  className="font-semibold text-[var(--accent-primary)] underline-offset-4 hover:underline"
                >
                  The Science
                </button>{' '}
                or manage stored data on{' '}
                <button
                  type="button"
                  onClick={() => navigateTo('privacy')}
                  className="font-semibold text-[var(--accent-secondary)] underline-offset-4 hover:underline"
                >
                  About &amp; Privacy
                </button>
                .
              </span>
            </div>
          </div>
        </section>
      </div>

      <ConfirmModal
        open={confirmRestartOpen}
        title="Restart the assessment?"
        description="Starting over clears your current 50 answers. Click Cancel and choose Save Snapshot & Retake if you want to compare future results against today's baseline."
        confirmLabel="Restart from Question 1"
        destructive
        onConfirm={handleConfirmRestart}
        onCancel={() => setConfirmRestartOpen(false)}
      />
    </div>
  )
}
