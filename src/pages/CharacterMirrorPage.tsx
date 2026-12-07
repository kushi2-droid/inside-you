import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  BookOpen,
  Compass,
  Film,
  Filter,
  HelpCircle,
  Info,
  Layers,
  RotateCcw,
  Search,
  Shield,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { CharacterPortrait } from '../components/CharacterPortrait.tsx'
import { useAssessment } from '../context/useAssessment.ts'
import {
  ALL_CHARACTERS,
  CHARACTER_CATEGORIES,
  CHARACTER_CATEGORY_META,
  CHARACTER_MIRROR_SCENARIOS,
  type CharacterCategory,
  type CharacterMatchReport,
  type CharacterProfile,
} from '../data/characterMirror/index.ts'
import { DIMENSIONS, DIMENSIONS_MAP } from '../data/dimensions.ts'
import {
  computeLibraryAlignmentSummary,
  filterAndSortCharacters,
  getLibraryFilterOptions,
  groupCharactersByCategory,
  resolveCharacterDetailReport,
  type LibrarySortOption,
} from '../engine/characterLibrary.ts'
import { extractScoreMap, generateCharacterMirrorMatches } from '../engine/characterMirror.ts'
import { navigateTo } from '../utils/router.ts'

function CategoryBadgeIcon({
  category,
  className,
}: {
  category: CharacterCategory
  className?: string
}) {
  if (category === 'movies') return <Film className={className} />
  if (category === 'superheroes') return <Shield className={className} />
  return <BookOpen className={className} />
}

function SimilarityPill({
  label,
  alignmentIndex,
  role,
}: {
  label: string
  alignmentIndex: number
  role: 'primary' | 'secondary' | 'contrasting'
}) {
  const styles =
    role === 'primary'
      ? 'border-emerald-500/35 bg-emerald-500/12 text-emerald-400'
      : role === 'secondary'
        ? 'border-[var(--border-accent)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
        : 'border-amber-500/35 bg-amber-500/12 text-amber-400'

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${styles}`}
      >
        {label}
      </span>
      <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
        Alignment pattern: {alignmentIndex}/100
      </span>
    </div>
  )
}

function MatchReportCard({
  report,
  onInspectCharacter,
  defaultExpanded = false,
}: {
  report: CharacterMatchReport
  onInspectCharacter: (char: CharacterProfile) => void
  defaultExpanded?: boolean
}) {
  const [expanded, setExpanded] = useState(defaultExpanded)

  const roleHeading =
    report.role === 'primary'
      ? 'Primary Character Mirror'
      : report.role === 'secondary'
        ? 'Alternative Resemblance'
        : 'Thought-Provoking Contrast'

  const accentBorder =
    report.role === 'primary'
      ? 'border-[var(--border-accent)]'
      : 'border-[var(--border-subtle)]'

  return (
    <article className={`editorial-surface rounded-3xl border p-5 sm:p-7 ${accentBorder}`}>
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <button
            type="button"
            onClick={() => onInspectCharacter(report.character)}
            aria-label={`Open full profile for ${report.character.name}`}
            className="group self-start transition hover:opacity-95"
          >
            <CharacterPortrait
              src={report.character.imagePath}
              alt={report.character.imageAlt}
              category={report.character.category}
              size={report.role === 'primary' ? 'md' : 'sm'}
              className="shadow-md"
            />
          </button>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-secondary)]">
                <CategoryBadgeIcon category={report.character.category} className="h-3.5 w-3.5" />
                {roleHeading}
              </span>
              <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] text-[var(--text-muted)]">
                {report.character.subRegion}
              </span>
            </div>
            <h2 className="font-display mt-1.5 text-2xl font-bold text-[var(--text-primary)]">
              {report.character.name}
            </h2>
            <p className="mt-0.5 text-xs font-medium text-[var(--text-muted)]">
              {report.character.universe}
            </p>
            <p className="mt-2 max-w-xl text-xs leading-relaxed text-[var(--text-secondary)]">
              {report.character.shortIntro}
            </p>
          </div>
        </div>

        <div className="shrink-0">
          <SimilarityPill
            label={report.similarityLabel}
            alignmentIndex={report.alignmentIndex}
            role={report.role}
          />
        </div>
      </div>

      {/* 1. Character Portrait & Values + 2. Why This Character */}
      <div className="mt-5 grid gap-4 lg:grid-cols-12">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4 lg:col-span-5">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Character Overview
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
            {report.character.personalityDescription}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {report.character.coreValues.map((val) => (
              <span
                key={val}
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]"
              >
                {val}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4 lg:col-span-7">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
            Why This Character?
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
            {report.whyThisCharacter}
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-primary)] transition hover:opacity-90"
            >
              {expanded ? 'Hide Full Breakdown' : 'Inspect 7-Part Mirror Report'}
              <ArrowRight className={`h-3.5 w-3.5 transition ${expanded ? 'rotate-90' : ''}`} />
            </button>
            <button
              type="button"
              onClick={() => onInspectCharacter(report.character)}
              className="text-xs font-medium text-[var(--text-secondary)] underline decoration-[var(--border-accent)] underline-offset-4 hover:text-[var(--text-primary)]"
            >
              Open Full Visual Profile
            </button>
          </div>
        </div>
      </div>

      {expanded && (
        <div className="mt-5 space-y-5 border-t border-[var(--border-subtle)] pt-5">
          {/* 3. Shared Traits + 4. Dimension Connections */}
          <div className="grid gap-4 lg:grid-cols-12">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4 lg:col-span-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Shared Traits &amp; Values
              </div>
              <ul className="mt-3 space-y-2.5">
                {report.sharedTraits.map((trait) => (
                  <li
                    key={trait}
                    className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-secondary)]" />
                    <span>{trait}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4 lg:col-span-7">
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Dimension Connections (Your Profile vs. Portrayal)
              </div>
              <div className="mt-3 space-y-3.5">
                {report.dimensionConnections.map((conn) => (
                  <div
                    key={conn.dimensionId}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[var(--text-primary)]">
                        {conn.dimensionName}
                      </span>
                      <span className="text-[11px] font-medium text-[var(--accent-secondary)]">
                        {conn.difference}-pt gap ({conn.userTendencyLabel})
                      </span>
                    </div>
                    <div className="mt-2 grid gap-1.5">
                      <div className="flex items-center gap-2 text-[11px] text-[var(--text-secondary)]">
                        <span className="w-16 shrink-0 text-[var(--text-muted)]">You</span>
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                          <div
                            className="h-full rounded-full bg-[var(--accent-primary)]"
                            style={{ width: `${conn.userScore}%` }}
                          />
                        </div>
                        <span className="w-10 text-right font-semibold text-[var(--text-primary)]">
                          {conn.userScore}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-[var(--text-secondary)]">
                        <span className="w-16 shrink-0 text-[var(--text-muted)]">Character</span>
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                          <div
                            className="h-full rounded-full bg-[var(--accent-secondary)]"
                            style={{ width: `${conn.characterScore}%` }}
                          />
                        </div>
                        <span className="w-10 text-right font-semibold text-[var(--text-primary)]">
                          {conn.characterScore}
                        </span>
                      </div>
                    </div>
                    <p className="mt-2 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                      {conn.resemblanceExplanation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 5. Where You Differ + 6. Interesting Connection + 7. Reflection Question */}
          <div className="grid gap-4 lg:grid-cols-3">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                Where You Differ
              </div>
              <div className="mt-2.5 space-y-2.5">
                {report.whereYouDiffer.map((diff) => (
                  <p
                    key={diff.dimensionId}
                    className="text-xs leading-relaxed text-[var(--text-secondary)]"
                  >
                    <strong className="text-[var(--text-primary)]">{diff.dimensionName}:</strong>{' '}
                    {diff.differenceExplanation}
                  </p>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                The Interesting Connection
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {report.interestingConnection}
              </p>
              <div className="mt-3 text-[11px] text-[var(--text-muted)]">
                {report.character.sourceNotes}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                <HelpCircle className="h-3.5 w-3.5" />
                Reflection Prompt
              </div>
              <p className="mt-2.5 text-sm font-medium leading-relaxed text-[var(--text-primary)]">
                {report.reflectionQuestion}
              </p>
            </div>
          </div>
        </div>
      )}
    </article>
  )
}

function CharacterLibraryCard({
  character,
  matchRole,
  alignmentIndex,
  onSelect,
}: {
  character: CharacterProfile
  matchRole?: 'Primary Match' | 'Alternative Match' | 'Contrast Foil'
  alignmentIndex?: number
  onSelect: (char: CharacterProfile) => void
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(character)}
      className="group editorial-surface flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] text-left transition duration-200 hover:-translate-y-0.5 hover:border-[var(--border-accent)]"
    >
      <div className="p-3 pb-0">
        <CharacterPortrait
          src={character.imagePath}
          alt={character.imageAlt}
          category={character.category}
          size="card"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 pt-3">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[var(--text-muted)]">
            <span className="truncate">{character.subRegion}</span>
            <CategoryBadgeIcon
              category={character.category}
              className="h-3.5 w-3.5 shrink-0 text-[var(--accent-secondary)]"
            />
          </div>

          <h3 className="font-display mt-1 text-base font-bold leading-snug text-[var(--text-primary)]">
            {character.name}
          </h3>
          <div className="mt-0.5 truncate text-[11px] font-semibold text-[var(--accent-secondary)]">
            {character.universe}
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] line-clamp-3">
            {character.shortIntro}
          </p>
        </div>

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3">
          {matchRole ? (
            <span className="rounded-full border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--accent-primary)]">
              {matchRole}
            </span>
          ) : typeof alignmentIndex === 'number' ? (
            <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]">
              Alignment {alignmentIndex}/100
            </span>
          ) : (
            <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[10px] font-medium text-[var(--text-muted)]">
              {CHARACTER_CATEGORY_META[character.category].shortLabel}
            </span>
          )}
          <span className="text-[11px] font-semibold text-[var(--text-primary)] transition group-hover:text-[var(--accent-primary)]">
            View Profile &rarr;
          </span>
        </div>
      </div>
    </button>
  )
}

export function CharacterMirrorPage() {
  const {
    scoring,
    characterMirrorState,
    setCharacterMirrorCategory,
    selectCharacterMirrorScenario,
    clearCharacterMirrorScenarios,
    resetCharacterMirror,
  } = useAssessment()
  const [viewTab, setViewTab] = useState<'matches' | 'library'>(() =>
    scoring.canGenerateReport ? 'matches' : 'library',
  )
  const [searchQuery, setSearchQuery] = useState('')
  const [libraryCategory, setLibraryCategory] = useState<CharacterCategory | 'all'>('all')
  const [libraryUniverse, setLibraryUniverse] = useState<string>('all')
  const [recommendedOnly, setRecommendedOnly] = useState(false)
  const [sortBy, setSortBy] = useState<LibrarySortOption>('curated')
  const [selectedCharacter, setSelectedCharacter] = useState<CharacterProfile | null>(null)
  const [showRefinementPanel, setShowRefinementPanel] = useState(false)
  const [compareBaselineOnly, setCompareBaselineOnly] = useState(false)

  const selectedCategory = characterMirrorState.selectedCategory
  const scenarioAnswers = characterMirrorState.scenarioAnswers
  const answeredScenarios = Object.keys(scenarioAnswers).filter((k) => Boolean(scenarioAnswers[k]))

  useEffect(() => {
    if (!selectedCharacter) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCharacter(null)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [selectedCharacter])

  const mirrorResult = useMemo(() => {
    if (!scoring.canGenerateReport) return null
    const answersForRun = compareBaselineOnly ? {} : scenarioAnswers
    return generateCharacterMirrorMatches(scoring, answersForRun)
  }, [scoring, scenarioAnswers, compareBaselineOnly])

  const baselineMirror = useMemo(() => {
    if (!scoring.canGenerateReport) return null
    return generateCharacterMirrorMatches(scoring, {})
  }, [scoring])

  const activeCategoryMeta = CHARACTER_CATEGORY_META[selectedCategory]
  const activeBundle = mirrorResult?.matchesByCategory[selectedCategory] ?? null
  const baselinePrimary = baselineMirror?.matchesByCategory[selectedCategory]?.primary ?? null

  const activeUserScores = useMemo(() => {
    if (!scoring.canGenerateReport) return null
    return mirrorResult?.usedScores ?? extractScoreMap(scoring)
  }, [scoring, mirrorResult])

  const libraryAlignment = useMemo(() => {
    if (!activeUserScores) return null
    return computeLibraryAlignmentSummary(
      activeUserScores,
      ALL_CHARACTERS,
      mirrorResult?.matchesByCategory,
    )
  }, [activeUserScores, mirrorResult])

  const { subRegions: subRegionOptions, universes: universeOptions } = useMemo(
    () => getLibraryFilterOptions(ALL_CHARACTERS, libraryCategory),
    [libraryCategory],
  )

  const matchRoleLookup = useMemo(() => {
    const map = new Map<string, 'Primary Match' | 'Alternative Match' | 'Contrast Foil'>()
    if (!mirrorResult) return map
    for (const cat of CHARACTER_CATEGORIES) {
      const b = mirrorResult.matchesByCategory[cat]
      if (b.primary) map.set(b.primary.character.id, 'Primary Match')
      if (b.secondary) map.set(b.secondary.character.id, 'Alternative Match')
      if (b.contrasting) map.set(b.contrasting.character.id, 'Contrast Foil')
    }
    return map
  }, [mirrorResult])

  const matchReportsById = useMemo(() => {
    const map = new Map<string, CharacterMatchReport>()
    if (!mirrorResult) return map
    for (const cat of CHARACTER_CATEGORIES) {
      const b = mirrorResult.matchesByCategory[cat]
      if (b.primary) map.set(b.primary.character.id, b.primary)
      if (b.secondary) map.set(b.secondary.character.id, b.secondary)
      if (b.contrasting) map.set(b.contrasting.character.id, b.contrasting)
    }
    return map
  }, [mirrorResult])

  const filteredLibrary = useMemo(
    () =>
      filterAndSortCharacters(ALL_CHARACTERS, {
        searchQuery,
        category: libraryCategory,
        universeOrRegion: libraryUniverse,
        recommendedOnly,
        recommendedIds: libraryAlignment?.recommendedIds,
        alignmentById: libraryAlignment?.alignmentById,
        sortBy: !scoring.canGenerateReport && sortBy === 'alignment' ? 'curated' : sortBy,
      }),
    [
      searchQuery,
      libraryCategory,
      libraryUniverse,
      recommendedOnly,
      libraryAlignment,
      scoring.canGenerateReport,
      sortBy,
    ],
  )

  const groupedLibrarySections = useMemo(
    () => groupCharactersByCategory(filteredLibrary),
    [filteredLibrary],
  )

  const selectedDetailReport = useMemo(() => {
    if (!selectedCharacter || !libraryAlignment) return null
    return resolveCharacterDetailReport(
      selectedCharacter,
      scoring.canGenerateReport,
      matchReportsById,
      libraryAlignment.scoredById,
    )
  }, [selectedCharacter, scoring.canGenerateReport, matchReportsById, libraryAlignment])

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    libraryCategory !== 'all' ||
    libraryUniverse !== 'all' ||
    recommendedOnly ||
    sortBy !== 'curated'

  const handleClearFilters = () => {
    setSearchQuery('')
    setLibraryCategory('all')
    setLibraryUniverse('all')
    setRecommendedOnly(false)
    setSortBy('curated')
  }

  const handleSelectCategory = (cat: CharacterCategory) => {
    setCharacterMirrorCategory(cat)
  }

  const handleSelectScenarioChoice = (scenarioId: string, choiceId: string) => {
    setCompareBaselineOnly(false)
    selectCharacterMirrorScenario(scenarioId, choiceId)
  }

  const handleResetMirrorPreferences = () => {
    setCompareBaselineOnly(false)
    resetCharacterMirror()
  }

  const countsByCategory = useMemo(() => {
    const counts: Record<CharacterCategory, number> = {
      movies: 0,
      superheroes: 0,
      mythology: 0,
    }
    for (const c of ALL_CHARACTERS) {
      counts[c.category]++
    }
    return counts
  }, [])

  return (
    <div className="ambient-backdrop">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        {/* Header Bar */}
        <section className="editorial-surface rounded-3xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigateTo(scoring.canGenerateReport ? 'results' : 'landing')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  {scoring.canGenerateReport ? 'Back to Report' : 'Back to Home'}
                </button>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--accent-primary)]">
                  <Sparkles className="h-3.5 w-3.5" />
                  CHARACTER MIRROR
                </div>
              </div>

              <h1 className="font-display mt-3 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
                Character Mirror
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                Explore {ALL_CHARACTERS.length} illustrated character portraits across Indian &amp;
                international cinema, superheroes, and Hindu epic literature—comparing personality
                tendencies calmly against your assessment profile.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex max-w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-1">
                <button
                  type="button"
                  onClick={() => setViewTab('matches')}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition sm:px-3 sm:text-xs ${
                    viewTab === 'matches'
                      ? 'bg-[var(--accent-primary)] text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <UserCheck className="h-3.5 w-3.5 shrink-0" />
                  Your Matches
                </button>
                <button
                  type="button"
                  onClick={() => setViewTab('library')}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition sm:px-3 sm:text-xs ${
                    viewTab === 'library'
                      ? 'bg-[var(--accent-primary)] text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5 shrink-0" />
                  Character Library ({ALL_CHARACTERS.length})
                </button>
              </div>

              {(answeredScenarios.length > 0 || selectedCategory !== 'movies') && (
                <button
                  type="button"
                  onClick={handleResetMirrorPreferences}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:border-rose-500/40 hover:text-rose-400"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Mirror State
                </button>
              )}
            </div>
          </div>

          <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3.5 text-xs leading-relaxed text-[var(--text-secondary)]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-secondary)]" />
            <span>
              <strong>Interpretive Notice:</strong> Character Mirror maps your 8 INSIDE YOU dimension
              tendencies to curated literary and cinematic portraits purely for self-reflection.
              Portraits use original stylized local SVG illustrations created purely for this visual
              library. All computation stays 100% inside your browser.
            </span>
          </div>
        </section>

        {/* TAB 1: PERSONAL MATCHES */}
        {viewTab === 'matches' && (
          <div className="mt-7 space-y-6">
            {!scoring.canGenerateReport ? (
              <div className="editorial-surface rounded-3xl p-7 text-center sm:p-10">
                <Compass className="mx-auto h-10 w-10 text-[var(--accent-primary)]" />
                <h2 className="font-display mt-3 text-xl font-bold text-[var(--text-primary)]">
                  Complete Your Assessment to Unlock Personal Character Matches
                </h2>
                <p className="mx-auto mt-2 max-w-xl text-sm text-[var(--text-secondary)]">
                  Character Mirror compares all eight personality dimensions from your completed
                  50-question assessment against our curated library. Finish the assessment first—or
                  browse all {ALL_CHARACTERS.length} character studies directly right now.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigateTo('intro')}
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-primary-strong)]"
                  >
                    Start / Resume Assessment
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewTab('library')}
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--border-accent)]"
                  >
                    Browse All {ALL_CHARACTERS.length} Characters
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Category Tabs */}
                <div className="grid gap-3 sm:grid-cols-3">
                  {CHARACTER_CATEGORIES.map((cat) => {
                    const meta = CHARACTER_CATEGORY_META[cat]
                    const active = selectedCategory === cat
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => handleSelectCategory(cat)}
                        className={`editorial-surface flex items-start gap-3.5 rounded-2xl border p-4 text-left transition ${
                          active
                            ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]'
                            : 'border-[var(--border-subtle)] hover:border-[var(--border-accent)]'
                        }`}
                      >
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                            active
                              ? 'bg-[var(--accent-primary)] text-white'
                              : 'bg-[var(--bg-subtle)] text-[var(--accent-secondary)]'
                          }`}
                        >
                          <CategoryBadgeIcon category={cat} className="h-5 w-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <div className="font-display text-sm font-bold text-[var(--text-primary)]">
                              {meta.label}
                            </div>
                            <span className="rounded-full bg-[var(--bg-elevated)] px-2 py-0.5 text-[10px] font-semibold text-[var(--text-muted)]">
                              {countsByCategory[cat]}
                            </span>
                          </div>
                          <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                            {meta.eyebrow}
                          </div>
                        </div>
                      </button>
                    )
                  })}
                </div>

                {/* Category Description & Cultural Respect Note */}
                <div className="editorial-surface rounded-2xl p-5">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--accent-secondary)]">
                        {activeCategoryMeta.eyebrow}
                      </span>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {activeCategoryMeta.description}
                      </p>
                    </div>

                    {answeredScenarios.length > 0 && (
                      <div className="flex shrink-0 flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${
                            compareBaselineOnly
                              ? 'border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                              : 'border-emerald-500/35 bg-emerald-500/12 text-emerald-400'
                          }`}
                        >
                          {compareBaselineOnly
                            ? 'Viewing: Baseline 50Q Only'
                            : `Viewing: Refined (+${answeredScenarios.length} Mirror Prompts)`}
                        </span>
                        <button
                          type="button"
                          onClick={() => setCompareBaselineOnly((p) => !p)}
                          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)] hover:border-[var(--border-accent)]"
                        >
                          {compareBaselineOnly
                            ? 'Show Refined Match'
                            : `Compare Baseline (${baselinePrimary?.character.name ?? 'N/A'})`}
                        </button>
                      </div>
                    )}
                  </div>

                  {activeCategoryMeta.culturalNote && (
                    <div className="mt-3.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs leading-relaxed text-[var(--text-primary)]">
                      <strong>Cultural &amp; Literary Framing Note:</strong>{' '}
                      {activeCategoryMeta.culturalNote}
                    </div>
                  )}
                </div>

                {/* Primary, Secondary & Contrasting Match Cards */}
                {activeBundle?.noMatchReason || !activeBundle?.primary ? (
                  <div className="editorial-surface rounded-2xl p-6 text-sm text-[var(--text-secondary)]">
                    {activeBundle?.noMatchReason ??
                      'No sufficiently grounded match emerged in this category. Explore the full Character Library freely.'}
                  </div>
                ) : (
                  <div className="space-y-5">
                    <MatchReportCard
                      key={`${selectedCategory}-primary-${activeBundle.primary.character.id}-${compareBaselineOnly}`}
                      report={activeBundle.primary}
                      onInspectCharacter={setSelectedCharacter}
                      defaultExpanded
                    />

                    <div className="grid gap-5 lg:grid-cols-2">
                      {activeBundle.secondary && (
                        <MatchReportCard
                          key={`${selectedCategory}-secondary-${activeBundle.secondary.character.id}-${compareBaselineOnly}`}
                          report={activeBundle.secondary}
                          onInspectCharacter={setSelectedCharacter}
                        />
                      )}

                      {activeBundle.contrasting ? (
                        <MatchReportCard
                          key={`${selectedCategory}-contrasting-${activeBundle.contrasting.character.id}-${compareBaselineOnly}`}
                          report={activeBundle.contrasting}
                          onInspectCharacter={setSelectedCharacter}
                        />
                      ) : (
                        <div className="editorial-surface rounded-2xl p-5 text-xs leading-relaxed text-[var(--text-secondary)]">
                          <strong className="text-[var(--text-primary)]">
                            Contrasting Match Not Forced:
                          </strong>{' '}
                          Because your dimension pattern spans balanced or wide middle tendencies in{' '}
                          {activeCategoryMeta.label}, no single character showed strong enough
                          opposite polarity to label a meaningful contrast foil honestly.
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Optional Refinement Scenarios (Section 10) */}
                <section className="editorial-surface rounded-3xl p-6 sm:p-7">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                          Optional Behavioural Nuance
                        </span>
                        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] text-[var(--text-muted)]">
                          Never modifies your 50-question assessment scores
                        </span>
                      </div>
                      <h2 className="font-display mt-1.5 text-xl font-bold text-[var(--text-primary)]">
                        Want a more detailed character match?
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                        Explore six quick situational prompts around uncertainty, loyalty, and
                        leadership. Your responses refine Character Mirror comparisons locally while
                        keeping your core assessment report completely untouched.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {answeredScenarios.length > 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            setCompareBaselineOnly(false)
                            clearCharacterMirrorScenarios()
                          }}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:border-rose-500/40 hover:text-rose-400"
                        >
                          Clear Scenario Answers ({answeredScenarios.length}/
                          {CHARACTER_MIRROR_SCENARIOS.length})
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setShowRefinementPanel((p) => !p)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[var(--accent-primary-strong)]"
                      >
                        {showRefinementPanel
                          ? 'Hide Scenarios'
                          : answeredScenarios.length > 0
                            ? `Edit Scenarios (${answeredScenarios.length}/${CHARACTER_MIRROR_SCENARIOS.length})`
                            : 'Explore 6 Optional Scenarios'}
                      </button>
                    </div>
                  </div>

                  {showRefinementPanel && (
                    <div className="mt-6 grid gap-4 border-t border-[var(--border-subtle)] pt-6 lg:grid-cols-2">
                      {CHARACTER_MIRROR_SCENARIOS.map((sc) => {
                        const chosen = scenarioAnswers[sc.id]
                        return (
                          <div
                            key={sc.id}
                            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4.5"
                          >
                            <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-secondary)]">
                              <span>
                                Scenario {sc.order} &bull; {sc.theme}
                              </span>
                              {chosen && <span className="text-emerald-400">Answered</span>}
                            </div>
                            <p className="mt-2 text-sm font-medium leading-snug text-[var(--text-primary)]">
                              {sc.prompt}
                            </p>
                            <div className="mt-3 space-y-2">
                              {sc.choices.map((choice) => {
                                const active = chosen === choice.id
                                return (
                                  <button
                                    key={choice.id}
                                    type="button"
                                    onClick={() => handleSelectScenarioChoice(sc.id, choice.id)}
                                    className={`w-full rounded-xl border p-3 text-left transition ${
                                      active
                                        ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]'
                                        : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:border-[var(--border-accent)]'
                                    }`}
                                  >
                                    <div className="text-xs font-semibold text-[var(--text-primary)]">
                                      {choice.label}
                                    </div>
                                    <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                                      {choice.detail}
                                    </div>
                                  </button>
                                )
                              })}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </section>
              </>
            )}
          </div>
        )}

        {/* TAB 2: VISUAL CHARACTER LIBRARY */}
        {viewTab === 'library' && (
          <div className="mt-7 space-y-7">
            <section className="editorial-surface rounded-2xl p-5">
              <div className="grid gap-3 md:grid-cols-12">
                <div className="relative md:col-span-5">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search name, film, universe, or value..."
                    aria-label="Search characters in library"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-2.5 pl-10 pr-3 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                </div>

                <div className="md:col-span-3">
                  <select
                    aria-label="Filter by character category"
                    value={libraryCategory}
                    onChange={(e) => {
                      setLibraryCategory(e.target.value as CharacterCategory | 'all')
                      setLibraryUniverse('all')
                    }}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2.5 text-xs text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                  >
                    <option value="all">All Categories ({ALL_CHARACTERS.length})</option>
                    <option value="movies">Movie Characters ({countsByCategory.movies})</option>
                    <option value="superheroes">Superheroes ({countsByCategory.superheroes})</option>
                    <option value="mythology">
                      Hindu Mythology ({countsByCategory.mythology})
                    </option>
                  </select>
                </div>

                <div className="md:col-span-4">
                  <div className="relative">
                    <Filter className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
                    <select
                      aria-label="Filter by universe, franchise or tradition"
                      value={libraryUniverse}
                      onChange={(e) => setLibraryUniverse(e.target.value)}
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-2.5 pl-9 pr-3 text-xs text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                    >
                      <option value="all">All Cinemas, Universes &amp; Traditions</option>
                      <optgroup label="Cinema, Comic Universe & Tradition">
                        {subRegionOptions.map((reg) => (
                          <option key={`sub-${reg}`} value={reg}>
                            {reg}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Film, Series or Epic">
                        {universeOptions.map((univ) => (
                          <option key={`univ-${univ}`} value={univ}>
                            {univ}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </div>
                </div>
              </div>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-3.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative flex items-center">
                    <ArrowUpDown className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[var(--text-muted)]" />
                    <select
                      aria-label="Sort character library"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as LibrarySortOption)}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-1.5 pl-8 pr-3 text-xs text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                    >
                      <option value="curated">Sort: Curated Sections</option>
                      {scoring.canGenerateReport && (
                        <option value="alignment">Sort: Closest Alignment</option>
                      )}
                      <option value="az">Sort: Alphabetical (A–Z)</option>
                      <option value="za">Sort: Alphabetical (Z–A)</option>
                    </select>
                  </div>

                  {scoring.canGenerateReport && (
                    <button
                      type="button"
                      aria-pressed={recommendedOnly}
                      onClick={() => setRecommendedOnly((p) => !p)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                        recommendedOnly
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Recommended Matches Only ({libraryAlignment?.recommendedIds.size ?? 0})
                    </button>
                  )}

                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={handleClearFilters}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-rose-500/40 hover:text-rose-400"
                    >
                      Clear Filters
                    </button>
                  )}
                </div>

                <div className="text-xs font-medium text-[var(--text-muted)]">
                  Showing <strong className="text-[var(--text-primary)]">{filteredLibrary.length}</strong> of{' '}
                  {ALL_CHARACTERS.length} portraits
                </div>
              </div>
            </section>

            {/* Three Visually Distinct Category Sections */}
            {groupedLibrarySections.map(({ category, items }) => {
              const meta = CHARACTER_CATEGORY_META[category]
              return (
                <section key={category} className="space-y-4">
                  <div className="editorial-surface rounded-2xl border border-[var(--border-subtle)] p-5 sm:p-6">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <div className="flex items-start gap-3.5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                          <CategoryBadgeIcon category={category} className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-secondary)]">
                              {meta.eyebrow}
                            </span>
                            <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--text-secondary)]">
                              {items.length} portraits
                            </span>
                          </div>
                          <h2 className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)]">
                            {meta.label}
                          </h2>
                          <p className="mt-1 max-w-3xl text-xs leading-relaxed text-[var(--text-secondary)]">
                            {meta.description}
                          </p>
                        </div>
                      </div>
                    </div>

                    {meta.culturalNote && (
                      <div className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs leading-relaxed text-[var(--text-primary)]">
                        <strong>Cultural &amp; Literary Framing Note:</strong> {meta.culturalNote}
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {items.map((char) => (
                      <CharacterLibraryCard
                        key={char.id}
                        character={char}
                        matchRole={matchRoleLookup.get(char.id)}
                        alignmentIndex={libraryAlignment?.alignmentById.get(char.id)}
                        onSelect={setSelectedCharacter}
                      />
                    ))}
                  </div>
                </section>
              )
            })}

            {filteredLibrary.length === 0 && (
              <div className="editorial-surface rounded-2xl p-8 text-center text-sm text-[var(--text-secondary)]">
                No characters match those active search or filter criteria.
              </div>
            )}
          </div>
        )}
      </div>

      {/* Character Profile Detail Modal */}
      <AnimatePresence>
        {selectedCharacter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={() => setSelectedCharacter(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              role="dialog"
              aria-modal="true"
              aria-label={selectedCharacter.name}
              onClick={(e) => e.stopPropagation()}
              className="editorial-surface max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[var(--border-accent)] p-6 sm:p-8"
            >
              {/* Modal Navigation Top Bar */}
              <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                <button
                  type="button"
                  onClick={() => setSelectedCharacter(null)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-accent)]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back to {CHARACTER_CATEGORY_META[selectedCharacter.category].label}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedCharacter(null)}
                  aria-label="Close character detail"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Hero Portrait + Core Profile */}
              <div className="mt-5 flex flex-col gap-6 md:flex-row md:items-start">
                <div className="flex justify-center md:justify-start">
                  <CharacterPortrait
                    src={selectedCharacter.imagePath}
                    alt={selectedCharacter.imageAlt}
                    category={selectedCharacter.category}
                    size="lg"
                    className="shadow-lg"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] px-3 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-primary)]">
                      <CategoryBadgeIcon category={selectedCharacter.category} className="h-3 w-3" />
                      {CHARACTER_CATEGORY_META[selectedCharacter.category].label}
                    </span>
                    <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] text-[var(--text-muted)]">
                      {selectedCharacter.subRegion}
                    </span>
                  </div>

                  <h2 className="font-display mt-2.5 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                    {selectedCharacter.name}
                  </h2>
                  <p className="mt-0.5 text-xs font-semibold text-[var(--accent-secondary)]">
                    {selectedCharacter.universe}
                  </p>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-[var(--text-primary)]">
                    {selectedCharacter.shortIntro}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {selectedCharacter.personalityDescription}
                  </p>

                  <div className="mt-4">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      Core Values
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {selectedCharacter.coreValues.map((val) => (
                        <span
                          key={val}
                          className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 text-[11px] font-medium text-[var(--text-secondary)]"
                        >
                          {val}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Personalized "Why This Character Matches You" Section */}
              {selectedDetailReport ? (
                <div className="mt-6 rounded-2xl border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                      Why This Character Matches Your Profile
                    </div>
                    <SimilarityPill
                      label={selectedDetailReport.similarityLabel}
                      alignmentIndex={selectedDetailReport.alignmentIndex}
                      role={selectedDetailReport.role}
                    />
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-primary)]">
                    {selectedDetailReport.whyThisCharacter}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    <strong className="text-[var(--text-primary)]">Notable Connection:</strong>{' '}
                    {selectedDetailReport.interestingConnection}
                  </p>
                </div>
              ) : (
                <div className="mt-6 flex flex-col justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4 sm:flex-row sm:items-center">
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    Complete the 50-question assessment to see your personal alignment index and why{' '}
                    <strong className="text-[var(--text-primary)]">{selectedCharacter.name}</strong>{' '}
                    resembles or contrasts with your profile.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCharacter(null)
                      navigateTo('intro')
                    }}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[var(--accent-primary-strong)]"
                  >
                    Take Assessment
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              {/* Behavioural Tendencies & Strengths/Limitations */}
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Behavioural Tendencies
                  </div>
                  <ul className="mt-2.5 space-y-2 text-xs text-[var(--text-secondary)]">
                    {selectedCharacter.behaviouralPatterns.map((p) => (
                      <li key={p} className="flex items-start gap-2 leading-relaxed">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Strengths &amp; Contradictions
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selectedCharacter.strengths.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-400"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {selectedCharacter.limitationsOrContradictions.map((lim) => (
                      <li key={lim}>&bull; {lim}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Complete 8 Personality Dimensions Map */}
              <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    All 8 INSIDE YOU Personality Dimensions
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)]">
                    Editorial matching anchors &bull; Dominant traits highlighted
                  </div>
                </div>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {DIMENSIONS.map((dim) => {
                    const anchor = selectedCharacter.dimensionProfile[dim.id]
                    if (!anchor) return null
                    const userDimScore = activeUserScores?.[dim.id]
                    const isDominant = selectedCharacter.dominantDimensions.includes(dim.id)
                    const isSecondary = selectedCharacter.secondaryDimensions.includes(dim.id)
                    return (
                      <div
                        key={dim.id}
                        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
                          <span>{DIMENSIONS_MAP[dim.id].name}</span>
                          <div className="flex items-center gap-1.5">
                            {isDominant && (
                              <span className="rounded-full border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-primary)]">
                                Dominant
                              </span>
                            )}
                            {!isDominant && isSecondary && (
                              <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[10px] font-medium text-[var(--accent-secondary)]">
                                Secondary
                              </span>
                            )}
                            <span className="text-[var(--accent-secondary)]">{anchor.score}/100</span>
                          </div>
                        </div>

                        <div className="mt-2 space-y-1">
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                            <div
                              className="h-full rounded-full bg-[var(--accent-secondary)]"
                              style={{ width: `${anchor.score}%` }}
                            />
                          </div>
                          {typeof userDimScore === 'number' && (
                            <div className="flex items-center gap-2 text-[10px] text-[var(--text-muted)]">
                              <span>You: {userDimScore}/100</span>
                              <div className="h-1 flex-1 overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                                <div
                                  className="h-full rounded-full bg-[var(--accent-primary)]"
                                  style={{ width: `${userDimScore}%` }}
                                />
                              </div>
                            </div>
                          )}
                        </div>

                        <p className="mt-1.5 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                          {anchor.rationale}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Reflection Question & Cultural/Source Notes */}
              <div className="mt-4 rounded-2xl border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] p-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                  Reflection Prompt
                </div>
                <p className="mt-1.5 text-sm font-medium text-[var(--text-primary)]">
                  {selectedCharacter.reflectionQuestion}
                </p>
              </div>

              {CHARACTER_CATEGORY_META[selectedCharacter.category].culturalNote && (
                <div className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs leading-relaxed text-[var(--text-primary)]">
                  <strong>Cultural &amp; Interpretive Note:</strong>{' '}
                  {CHARACTER_CATEGORY_META[selectedCharacter.category].culturalNote}
                </div>
              )}

              <div className="mt-4 flex flex-col justify-between gap-3 border-t border-[var(--border-subtle)] pt-4 sm:flex-row sm:items-center">
                <p className="text-[11px] text-[var(--text-muted)]">
                  <strong>Source &amp; Context Note:</strong> {selectedCharacter.sourceNotes}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedCharacter(null)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-accent)]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Return to Character Mirror
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
