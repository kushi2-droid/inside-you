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
        // Keep workspace resilient offline
      }
    }

    void loadSummaries()

    return () => {
      cancelled = true
    }
  }, [scoring, answers, passedReport, characterMirrorState])

  const resolvedReport = passedReport ?? (scoring.canGenerateReport ? asyncReport : null)
  const activeCharacterPreview = scoring.canGenerateReport ? primaryCharacterPreview : null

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
      className={mode === 'home' ? 'mx-auto max-w-6xl px-4 py-12 sm:px-6' : 'no-print mt-8'}
    >
      <div className="editorial-surface rounded-3xl border border-[var(--border-accent)] p-6 sm:p-9">
        {/* Header Row + Reset All Work */}
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 lg:flex-row lg:items-center">
          <div>
            <div className="atelier-label inline-flex items-center gap-2 text-[var(--accent-primary)]">
              <UserCircle2 className="h-3.5 w-3.5" />
              Personal Workspace &bull; Browser-Local
            </div>
            <h2 className="font-display mt-2 text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
              Your Study &amp; Reflection Profile
            </h2>
            <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[var(--text-secondary)]">
              Tracks your assessment progress, saved reflections, and exploratory lenses—shaping a
              living qualitative summary directly from what you write on this device.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {mode === 'home' && scoring.canGenerateReport && (
              <button
                type="button"
                onClick={() => navigateTo('results')}
                className="btn-luxury-primary inline-flex items-center gap-1.5 rounded-full px-4.5 py-2.5 text-xs font-semibold tracking-wide"
              >
                Open Full Dossier
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}

            <button
              type="button"
              onClick={() => setConfirmResetOpen(true)}
              disabled={!reflectionProfile.hasAnyWork}
              aria-label="Reset all user work"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--tone-danger)]/40 bg-[var(--tone-danger-soft)] px-4.5 py-2.5 text-xs font-semibold text-[var(--tone-danger)] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset All Work
            </button>
          </div>
        </div>

        {resetDoneToast && (
          <div className="mt-5 flex items-center gap-2 rounded-2xl border border-[var(--tone-positive)]/40 bg-[var(--tone-positive-soft)] px-4 py-3 text-xs font-medium text-[var(--tone-positive)]">
            <Check className="h-4 w-4 shrink-0" />
            All assessment answers, reflections, snapshots, Other Perspective, and Character Mirror
            data have been cleared from this device.
          </div>
        )}

        {/* User Activity Summary Bar */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {[
            {
              label: 'Assessment',
              value: `${answeredCount}/${totalQuestions}`,
              sub: scoring.canGenerateReport
                ? resolvedReport?.archetypeTitle ?? 'Completed'
                : answeredCount > 0
                  ? 'In progress'
                  : 'Not started',
              accent: scoring.canGenerateReport,
            },
            {
              label: 'Written Notes',
              value: String(reflectionProfile.writtenNoteCount),
              sub: `${reflectionProfile.totalWords} words captured`,
            },
            {
              label: 'Other Perspective',
              value: `${activeOtherPerspectiveCount}/${otherPerspectiveLimit}`,
              sub: `${TOTAL_OTHER_PERSPECTIVE_PROMPTS} available`,
            },
            {
              label: 'Character Mirror',
              value: `${characterMirrorScenarioCount}/${TOTAL_CHARACTER_MIRROR_SCENARIOS}`,
              sub: activeCharacterPreview ? `Lead: ${activeCharacterPreview}` : 'Optional nuance',
            },
            {
              label: 'Saved Snapshots',
              value: String(savedSnapshots.length),
              sub: 'Timeline checkpoints',
              spanTwoMobile: true,
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className={`rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4 ${
                stat.spanTwoMobile ? 'col-span-2 sm:col-span-1' : ''
              }`}
            >
              <div className="text-[11px] font-medium text-[var(--text-muted)]">{stat.label}</div>
              <div className="font-mono-num mt-1 text-lg font-medium text-[var(--text-primary)]">
                {stat.value}
              </div>
              <div
                className={`mt-0.5 truncate text-[11px] ${
                  stat.accent ? 'text-[var(--accent-primary)]' : 'text-[var(--text-secondary)]'
                }`}
              >
                {stat.sub}
              </div>
            </div>
          ))}
        </div>

        {/* Synthesized Profile From Reflections + Quick Reflection Composer */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-5 sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="atelier-label inline-flex items-center gap-1.5 text-[var(--accent-primary)]">
                <Sparkles className="h-3.5 w-3.5" />
                User Profile From Reflections
              </div>
              <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                {reflectionProfile.hasWrittenReflections
                  ? `${reflectionProfile.writtenNoteCount} note${reflectionProfile.writtenNoteCount === 1 ? '' : 's'} analyzed`
                  : 'Baseline mode'}
              </span>
            </div>

            <h3 className="font-display mt-3 text-2xl font-semibold text-[var(--text-primary)]">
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
                <div className="atelier-label text-[var(--text-muted)]">
                  Themes Detected From Your Writing
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {reflectionProfile.detectedThemes.map((theme) => (
                    <span
                      key={theme.id}
                      className="rounded-full border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] px-3 py-1 text-xs text-[var(--text-primary)]"
                    >
                      <strong className="font-semibold">{theme.label}</strong>{' '}
                      <span className="text-[11px] text-[var(--accent-primary)]">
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
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-secondary)]"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            {reflectionProfile.writtenEntries.length > 0 && (
              <div className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4">
                <div className="atelier-label text-[var(--text-muted)]">
                  Saved Reflection Excerpts
                </div>
                {reflectionProfile.writtenEntries.slice(0, 3).map((entry) => (
                  <div
                    key={entry.promptId}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2.5 text-xs"
                  >
                    <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--text-primary)]">
                      <span>{entry.topic}</span>
                      <span className="font-mono-num text-[var(--text-muted)]">
                        {entry.wordCount}w
                      </span>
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

          <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-5 sm:p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="atelier-label inline-flex items-center gap-1.5 text-[var(--accent-secondary)]">
                  <PenLine className="h-3.5 w-3.5" />
                  Private Note Composer
                </div>
                {quickNoteValue.trim().length > 0 && (
                  <button
                    type="button"
                    onClick={() => updateJournalNote(GENERAL_REFLECTION_KEY, '')}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--tone-danger)] hover:underline"
                  >
                    <Trash2 className="h-3 w-3" />
                    Clear
                  </button>
                )}
              </div>

              <label
                htmlFor={`dashboard-reflection-input-${mode}`}
                className="mt-3 block text-xs leading-relaxed text-[var(--text-secondary)]"
              >
                Write a brief personal observation about how you navigate stress, protect
                boundaries, or make choices. Your reflection profile synthesizes themes live.
              </label>

              <textarea
                id={`dashboard-reflection-input-${mode}`}
                rows={6}
                value={quickNoteValue}
                onChange={(e) => updateJournalNote(GENERAL_REFLECTION_KEY, e.target.value)}
                placeholder="Example: I value unhurried solitude to think carefully, while staying steady under sudden changes and protecting honest relationships..."
                className="mt-3.5 w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 text-xs leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-accent)] focus:outline-none"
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
                  Stored exclusively in this browser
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
