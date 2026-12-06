import {
  ArrowRight,
  Check,
  PenLine,
  RotateCcw,
  Sparkles,
  Trash2,
  UserCircle2,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useAssessment } from '../context/useAssessment.ts'
import { ASSESSMENT_QUESTIONS } from '../data/questions.ts'
import { buildReflectionUserProfile } from '../engine/reflectionProfile.ts'
import type { PersonalizedProfileReport } from '../types/assessment.ts'
import { navigateTo } from '../utils/router.ts'
import { ConfirmModal } from './ConfirmModal.tsx'

interface UserDashboardSectionProps {
  mode: 'home' | 'results'
  report?: PersonalizedProfileReport | null
}

const GENERAL_REFLECTION_KEY = 'general_self_reflection'
const TOTAL_OTHER_PERSPECTIVE_PROMPTS = 20
const TOTAL_CHARACTER_MIRROR_SCENARIOS = 6

export function UserDashboardSection({ mode, report: passedReport }: UserDashboardSectionProps) {
  const {
    answers,
    answeredCount,
    totalQuestions,
    scoring,
    savedSnapshots,
    journal,
    otherPerspectiveAnswers,
    otherPerspectiveLimit,
    characterMirrorState,
    updateJournalNote,
    clearEverything,
  } = useAssessment()

  const [confirmResetOpen, setConfirmResetOpen] = useState(false)
  const [resetDoneToast, setResetDoneToast] = useState(false)
  const [asyncReport, setAsyncReport] = useState<PersonalizedProfileReport | null>(null)
  const [primaryCharacterPreview, setPrimaryCharacterPreview] = useState<string | null>(null)

  useEffect(() => {
    if (!scoring.canGenerateReport) {
      return
    }

    let cancelled = false

    const loadSummaries = async () => {
      try {
        const [{ generateCharacterMirrorMatches }, reportMod] = await Promise.all([
          import('../engine/characterMirror.ts'),
          passedReport ? Promise.resolve(null) : import('../engine/interpretation.ts'),
        ])

        if (cancelled) return

        if (reportMod) {
          setAsyncReport(
            reportMod.generatePersonalizedReport(scoring, answers, ASSESSMENT_QUESTIONS),
          )
        }

        const mirror = generateCharacterMirrorMatches(scoring, characterMirrorState.scenarioAnswers)
        if (!cancelled) {
          setPrimaryCharacterPreview(
            mirror.matchesByCategory[characterMirrorState.selectedCategory].primary?.character
              .name ?? null,
          )
        }
      } catch {
        // Keep core workspace functional even if lazy chunk fails offline
      }
    }

    void loadSummaries()

    return () => {
      cancelled = true
    }
  }, [scoring, answers, passedReport, characterMirrorState])

  const resolvedReport = passedReport ?? (scoring.canGenerateReport ? asyncReport : null)
  const activeCharacterPreview = scoring.canGenerateReport ? primaryCharacterPreview : null

  // Count answers active within the chosen session limit (op01..op{limit}) cleanly
  const activeOtherPerspectiveCount = useMemo(() => {
    let count = 0
    for (let i = 1; i <= otherPerspectiveLimit; i += 1) {
      const id = `op${String(i).padStart(2, '0')}`
      if (otherPerspectiveAnswers[id]) count += 1
    }
    return count
  }, [otherPerspectiveAnswers, otherPerspectiveLimit])

  const totalOtherPerspectiveAnswered = Object.keys(otherPerspectiveAnswers).filter((k) =>
    Boolean(otherPerspectiveAnswers[k]),
  ).length

  const characterMirrorScenarioCount = Object.keys(characterMirrorState.scenarioAnswers).filter(
    (k) => Boolean(characterMirrorState.scenarioAnswers[k]),
  ).length

  const reflectionProfile = useMemo(
    () =>
      buildReflectionUserProfile({
        journal,
        scoring,
        report: resolvedReport,
        answeredCount,
        otherPerspectiveCount: Math.max(activeOtherPerspectiveCount, totalOtherPerspectiveAnswered),
        characterMirrorScenarioCount,
        savedSnapshotsCount: savedSnapshots.length,
      }),
    [
      journal,
      scoring,
      resolvedReport,
      answeredCount,
      activeOtherPerspectiveCount,
      totalOtherPerspectiveAnswered,
      characterMirrorScenarioCount,
      savedSnapshots.length,
    ],
  )

  const quickNoteValue = journal.notes[GENERAL_REFLECTION_KEY] ?? ''

  const handleConfirmResetAll = () => {
    clearEverything()
    setConfirmResetOpen(false)
    setResetDoneToast(true)
    setTimeout(() => setResetDoneToast(false), 4500)
    if (mode === 'results') {
      navigateTo('landing')
    }
  }

  return (
    <section
      id="user-dashboard"
      aria-label="User dashboard and reflection profile"
      className={mode === 'home' ? 'mx-auto max-w-6xl px-4 pt-12 sm:px-6' : 'no-print mt-8'}
    >
      <div className="editorial-surface rounded-3xl border border-[var(--border-accent)] p-6 sm:p-8">
        {/* Header Row + Reset All Work Button */}
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 lg:flex-row lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-secondary)]">
              <UserCircle2 className="h-4 w-4" />
              User Section &bull; Browser-Local Workspace
            </div>
            <h2 className="font-display mt-1.5 text-2xl font-bold text-[var(--text-primary)]">
              Your User Dashboard &amp; Reflection Profile
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
              Tracks your assessment progress, saved reflections, and optional modules—and builds a
              personal summary shaped directly by your written reflections.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {mode === 'home' && scoring.canGenerateReport && (
              <button
                type="button"
                onClick={() => navigateTo('results')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[var(--accent-primary-strong)]"
              >
                Open Full Report
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}

            <button
              type="button"
              onClick={() => setConfirmResetOpen(true)}
              disabled={!reflectionProfile.hasAnyWork}
              aria-label="Reset all user work"
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-400 transition hover:bg-rose-500/20 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset All Work
            </button>
          </div>
        </div>

        {resetDoneToast && (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-2.5 text-xs font-medium text-emerald-400">
            <Check className="h-4 w-4 shrink-0" />
            All assessment answers, reflections, snapshots, Other Perspective, and Character Mirror
            data have been reset on this device.
          </div>
        )}

        {/* User Activity Summary Bar */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3.5">
            <div className="text-[11px] font-medium text-[var(--text-muted)]">Core Assessment</div>
            <div className="font-display mt-1 text-lg font-bold text-[var(--text-primary)]">
              {answeredCount}/{totalQuestions}
            </div>
            <div className="mt-0.5 text-[11px] text-[var(--accent-secondary)]">
              {scoring.canGenerateReport
                ? resolvedReport?.archetypeTitle ?? 'Completed'
                : answeredCount > 0
                  ? 'In progress'
                  : 'Not started'}
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3.5">
            <div className="text-[11px] font-medium text-[var(--text-muted)]">
              Written Reflections
            </div>
            <div className="font-display mt-1 text-lg font-bold text-[var(--text-primary)]">
              {reflectionProfile.writtenNoteCount}
            </div>
            <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
              {reflectionProfile.totalWords} words captured
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3.5">
            <div className="text-[11px] font-medium text-[var(--text-muted)]">
              Other Perspective
            </div>
            <div className="font-display mt-1 text-lg font-bold text-[var(--text-primary)]">
              {activeOtherPerspectiveCount}/{otherPerspectiveLimit}
            </div>
            <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
              {TOTAL_OTHER_PERSPECTIVE_PROMPTS} total available
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3.5">
            <div className="text-[11px] font-medium text-[var(--text-muted)]">Character Mirror</div>
            <div className="font-display mt-1 text-lg font-bold text-[var(--text-primary)]">
              {characterMirrorScenarioCount}/{TOTAL_CHARACTER_MIRROR_SCENARIOS}
            </div>
            <div className="mt-0.5 truncate text-[11px] text-[var(--text-secondary)]">
              {activeCharacterPreview ? `Top: ${activeCharacterPreview}` : 'Optional refinement'}
            </div>
          </div>

          <div className="col-span-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3.5 sm:col-span-1">
            <div className="text-[11px] font-medium text-[var(--text-muted)]">
              Saved Snapshots
            </div>
            <div className="font-display mt-1 text-lg font-bold text-[var(--text-primary)]">
              {savedSnapshots.length}
            </div>
            <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
              Evolution history
            </div>
          </div>
        </div>

        {/* Synthesized Profile From Reflections + Quick Reflection Composer */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-5 sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--accent-primary)]">
                <Sparkles className="h-3.5 w-3.5" />
                User Profile From Reflections
              </div>
              <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                {reflectionProfile.hasWrittenReflections
                  ? `${reflectionProfile.writtenNoteCount} note${reflectionProfile.writtenNoteCount === 1 ? '' : 's'} analyzed`
                  : 'Baseline mode'}
              </span>
            </div>

            <h3 className="font-display mt-2.5 text-xl font-bold text-[var(--text-primary)]">
              {reflectionProfile.profileTitle}
            </h3>
            <p className="mt-1 text-xs font-medium text-[var(--accent-secondary)]">
              {reflectionProfile.profileSubtitle}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {reflectionProfile.profileNarrative}
            </p>

            {reflectionProfile.detectedThemes.length > 0 && (
              <div className="mt-4">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Themes Detected From Your Writing
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {reflectionProfile.detectedThemes.map((theme) => (
                    <span
                      key={theme.id}
                      className="rounded-xl border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] px-3 py-1.5 text-xs text-[var(--text-primary)]"
                    >
                      <strong className="font-semibold">{theme.label}</strong>{' '}
                      <span className="text-[11px] text-[var(--accent-secondary)]">
                        ({theme.matchedTerms.join(', ')})
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            <ul className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4">
              {reflectionProfile.reflectionHighlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-secondary)]" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            {reflectionProfile.writtenEntries.length > 0 && (
              <div className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Saved Reflection Excerpts
                </div>
                {reflectionProfile.writtenEntries.slice(0, 3).map((entry) => (
                  <div
                    key={entry.promptId}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-xs"
                  >
                    <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--text-primary)]">
                      <span>{entry.topic}</span>
                      <span className="text-[var(--text-muted)]">{entry.wordCount} words</span>
                    </div>
                    <p className="mt-1 text-[var(--text-secondary)]">{entry.excerpt}</p>
                  </div>
                ))}
              </div>
            )}

            <p className="mt-4 text-[11px] leading-relaxed text-[var(--text-muted)]">
              {reflectionProfile.methodologyNote}
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-5 sm:p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent-secondary)]">
                  <PenLine className="h-3.5 w-3.5" />
                  Dashboard Reflection Input
                </div>
                {quickNoteValue.trim().length > 0 && (
                  <button
                    type="button"
                    onClick={() => updateJournalNote(GENERAL_REFLECTION_KEY, '')}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-rose-400 hover:underline"
                  >
                    <Trash2 className="h-3 w-3" />
                    Clear note
                  </button>
                )}
              </div>

              <label
                htmlFor={`dashboard-reflection-input-${mode}`}
                className="mt-2.5 block text-xs leading-relaxed text-[var(--text-secondary)]"
              >
                Write a brief personal reflection here (for example: how you handle stress, protect
                boundaries, plan goals, or connect with others). Your reflection profile updates live.
              </label>

              <textarea
                id={`dashboard-reflection-input-${mode}`}
                rows={5}
                value={quickNoteValue}
                onChange={(e) => updateJournalNote(GENERAL_REFLECTION_KEY, e.target.value)}
                placeholder="Example: I value quiet time to plan carefully, yet staying calm under unexpected pressure and keeping honest connections matters most to me..."
                className="mt-3 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 text-xs leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
              {scoring.canGenerateReport && mode === 'home' ? (
                <button
                  type="button"
                  onClick={() => navigateTo('results')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                >
                  Open 5 Personalized Reflection Prompts
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <span className="text-[11px] text-[var(--text-muted)]">
                  Saved automatically in browser LocalStorage
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <ConfirmModal
        open={confirmResetOpen}
        title="Reset all your work across INSIDE YOU?"
        description="This permanently removes your 50-question assessment progress, written reflections, Reflection Profile, Other Perspective responses, Character Mirror scenario selections, and saved Evolution snapshots from this browser."
        confirmLabel="Reset all work"
        destructive
        onConfirm={handleConfirmResetAll}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </section>
  )
}
