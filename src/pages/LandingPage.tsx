import { motion } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Eye,
  GitCompare,
  Layers,
  Lock,
  Sparkles,
} from 'lucide-react'
import { useState } from 'react'
import { ALL_CHARACTERS } from '../data/characterMirror/index.ts'
import { DIMENSIONS } from '../data/dimensions.ts'
import { UserDashboardSection } from '../components/UserDashboardSection.tsx'
import { useAssessment } from '../context/useAssessment.ts'
import type { DimensionId } from '../types/assessment.ts'
import {
  fadeUpVariant,
  LUXURY_TRANSITION,
  LUXURY_VIEWPORT,
  subtleScaleVariant,
} from '../utils/motion.ts'
import { navigateTo } from '../utils/router.ts'

const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'] as const

const ASTROLABE_COORDS: Array<{ cx: number; cy: number; lx: number; ly: number }> = [
  { cx: 190, cy: 52, lx: 190, ly: 32 },
  { cx: 288, cy: 92, lx: 318, ly: 82 },
  { cx: 328, cy: 190, lx: 356, ly: 190 },
  { cx: 288, cy: 288, lx: 318, ly: 300 },
  { cx: 190, cy: 328, lx: 190, ly: 354 },
  { cx: 92, cy: 288, lx: 62, ly: 300 },
  { cx: 52, cy: 190, lx: 22, ly: 190 },
  { cx: 92, cy: 92, lx: 62, ly: 82 },
]

function DimensionAbstractMotif({ dimId }: { dimId: DimensionId }) {
  switch (dimId) {
    case 'cognitive_style':
      return (
        <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
          <ellipse
            cx="20"
            cy="20"
            rx="15"
            ry="7"
            transform="rotate(-28 20 20)"
            fill="none"
            stroke="var(--accent-primary)"
            strokeWidth="1.2"
          />
          <ellipse
            cx="20"
            cy="20"
            rx="15"
            ry="7"
            transform="rotate(28 20 20)"
            fill="none"
            stroke="var(--accent-secondary)"
            strokeWidth="1.2"
          />
          <circle cx="20" cy="20" r="2.5" fill="var(--text-primary)" />
        </svg>
      )
    case 'social_orientation':
      return (
        <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
          <circle cx="15" cy="20" r="9" fill="none" stroke="var(--accent-primary)" strokeWidth="1.2" />
          <circle cx="25" cy="20" r="9" fill="none" stroke="var(--accent-secondary)" strokeWidth="1.2" />
          <circle cx="20" cy="20" r="2" fill="var(--accent-primary)" />
        </svg>
      )
    case 'emotional_patterns':
      return (
        <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
          <path
            d="M4 22 Q12 10 20 20 T36 18"
            fill="none"
            stroke="var(--accent-primary)"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <path
            d="M6 27 Q14 19 22 25 T34 24"
            fill="none"
            stroke="var(--accent-secondary)"
            strokeWidth="1"
            strokeDasharray="2 3"
          />
        </svg>
      )
    case 'decision_making':
      return (
        <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
          <line x1="20" y1="6" x2="20" y2="34" stroke="var(--accent-primary)" strokeWidth="1.2" />
          <line x1="7" y1="16" x2="33" y2="12" stroke="var(--accent-primary)" strokeWidth="1.3" />
          <polygon points="7,16 3,24 11,24" fill="none" stroke="var(--accent-secondary)" strokeWidth="1.1" />
          <polygon points="33,12 29,20 37,20" fill="none" stroke="var(--accent-secondary)" strokeWidth="1.1" />
        </svg>
      )
    case 'motivation':
      return (
        <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
          <path
            d="M11 31 L20 8 L29 31"
            fill="none"
            stroke="var(--accent-primary)"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="20" r="4" fill="none" stroke="var(--accent-secondary)" strokeWidth="1.2" />
        </svg>
      )
    case 'interpersonal_tendencies':
      return (
        <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
          <path
            d="M8 14 C14 26 26 26 32 14"
            fill="none"
            stroke="var(--accent-primary)"
            strokeWidth="1.25"
          />
          <path
            d="M8 26 C14 14 26 14 32 26"
            fill="none"
            stroke="var(--accent-secondary)"
            strokeWidth="1.25"
          />
        </svg>
      )
    case 'adaptability':
      return (
        <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
          <path
            d="M9 17 A12 12 0 0 1 30 14"
            fill="none"
            stroke="var(--accent-primary)"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path
            d="M31 23 A12 12 0 0 1 10 26"
            fill="none"
            stroke="var(--accent-secondary)"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <polygon points="31,15 26,12 29,10" fill="var(--accent-primary)" />
          <polygon points="9,25 14,28 11,30" fill="var(--accent-secondary)" />
        </svg>
      )
    case 'self_perception':
    default:
      return (
        <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
          <path
            d="M5 20 Q20 8 35 20 Q20 32 5 20 Z"
            fill="none"
            stroke="var(--accent-primary)"
            strokeWidth="1.2"
          />
          <circle cx="20" cy="20" r="4.5" fill="none" stroke="var(--accent-secondary)" strokeWidth="1.3" />
          <circle cx="20" cy="20" r="1.5" fill="var(--text-primary)" />
        </svg>
      )
  }
}

export function LandingPage() {
  const { answeredCount, totalQuestions, hasInProgressSession, scoring } = useAssessment()
  const [heroActiveIdx, setHeroActiveIdx] = useState(0)
  const [selectedDimId, setSelectedDimId] = useState<DimensionId>(DIMENSIONS[0].id)

  const activeHeroDim = DIMENSIONS[heroActiveIdx] ?? DIMENSIONS[0]
  const inspectedDim = DIMENSIONS.find((d) => d.id === selectedDimId) ?? DIMENSIONS[0]

  const scrollToExplore = () => {
    const el = document.getElementById('how-it-works')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="ambient-backdrop">
      {/* 1. CINEMATIC HERO */}
      <section className="relative overflow-hidden border-b border-[var(--border-subtle)]">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={LUXURY_TRANSITION}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              <Compass className="h-3.5 w-3.5" />
              Inside You &bull; Digital Psychology Atelier
            </div>

            <h1 className="font-display mt-7 text-4xl font-semibold leading-[1.05] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[4.15rem]">
              How well do you{' '}
              <em className="font-display font-medium italic text-[var(--accent-primary)]">
                really
              </em>{' '}
              know yourself?
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              Beyond the person you present to the world lies a more intricate story. Discover the
              patterns behind how you think, feel, connect, decide, and evolve.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigateTo('intro')}
                className="btn-luxury-primary inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide"
              >
                Begin your journey
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={scrollToExplore}
                className="btn-luxury-secondary inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium"
              >
                Explore the experience
              </button>
            </div>

            {(hasInProgressSession || scoring.canGenerateReport) && (
              <div className="mt-7 inline-flex flex-wrap items-center gap-3 rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-card)]/90 px-4.5 py-3 text-xs text-[var(--text-secondary)]">
                {scoring.canGenerateReport ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-[var(--accent-secondary)]" />
                    <span>
                      Completed assessment dossier saved locally ({totalQuestions}/{totalQuestions}).
                    </span>
                    <button
                      type="button"
                      onClick={() => navigateTo('results')}
                      className="font-semibold text-[var(--accent-primary)] underline-offset-4 hover:underline"
                    >
                      Open your report &rarr;
                    </button>
                  </>
                ) : (
                  <>
                    <span>
                      In-progress exploration saved ({answeredCount} of {totalQuestions} answered).
                    </span>
                    <button
                      type="button"
                      onClick={() => navigateTo('assessment')}
                      className="font-semibold text-[var(--accent-primary)] underline-offset-4 hover:underline"
                    >
                      Resume session &rarr;
                    </button>
                  </>
                )}
              </div>
            )}

            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-[var(--border-subtle)] pt-8 sm:max-w-lg">
              <div>
                <div className="font-display text-3xl font-semibold text-[var(--text-primary)]">
                  50
                </div>
                <div className="mt-1 text-xs leading-snug text-[var(--text-muted)]">
                  Layered prompts &amp; scenarios
                </div>
              </div>
              <div>
                <div className="font-display text-3xl font-semibold text-[var(--text-primary)]">
                  8
                </div>
                <div className="mt-1 text-xs leading-snug text-[var(--text-muted)]">
                  Interacting pattern axes
                </div>
              </div>
              <div>
                <div className="font-display text-3xl font-semibold text-[var(--text-primary)]">
                  68
                </div>
                <div className="mt-1 text-xs leading-snug text-[var(--text-muted)]">
                  Synthesized archetypes
                </div>
              </div>
            </div>
          </motion.div>

          {/* Original Interactive Abstract Astrolabe Composition */}
          <motion.div
            variants={subtleScaleVariant}
            initial="hidden"
            animate="visible"
            className="lg:col-span-5"
          >
            <div className="editorial-elevated relative overflow-hidden rounded-[2rem] border border-[var(--border-accent)] p-6 sm:p-8">
              <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                <span className="atelier-label text-[var(--text-muted)]">Architecture I–VIII</span>
                <span className="font-mono-num text-[var(--accent-primary)]">Interactive Atlas</span>
              </div>

              <div className="my-5 flex items-center justify-center">
                <svg
                  viewBox="0 0 380 380"
                  className="h-64 w-64 sm:h-80 sm:w-80"
                  role="img"
                  aria-label="Interactive eight-dimension psychological astrolabe"
                >
                  <defs>
                    <radialGradient id="heroGlowGrad" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.18" />
                      <stop offset="70%" stopColor="var(--accent-secondary)" stopOpacity="0.06" />
                      <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <circle cx="190" cy="190" r="165" fill="url(#heroGlowGrad)" className="pointer-events-none" />
                  <circle
                    cx="190"
                    cy="190"
                    r="142"
                    fill="none"
                    stroke="var(--border-subtle)"
                    strokeDasharray="3 6"
                    className="pointer-events-none"
                  />
                  <circle
                    cx="190"
                    cy="190"
                    r="102"
                    fill="none"
                    stroke="var(--border-subtle)"
                    className="pointer-events-none"
                  />
                  <circle
                    cx="190"
                    cy="190"
                    r="60"
                    fill="none"
                    stroke="var(--border-subtle)"
                    strokeDasharray="2 4"
                    className="pointer-events-none"
                  />

                  {ASTROLABE_COORDS.map((pt, idx) => (
                    <line
                      key={DIMENSIONS[idx].id}
                      x1="190"
                      y1="190"
                      x2={pt.cx}
                      y2={pt.cy}
                      stroke={
                        heroActiveIdx === idx ? 'var(--accent-primary)' : 'var(--border-subtle)'
                      }
                      strokeWidth={heroActiveIdx === idx ? '1.4' : '0.9'}
                      opacity={heroActiveIdx === idx ? 0.95 : 0.75}
                      className="pointer-events-none"
                    />
                  ))}

                  <polygon
                    points="190,62 272,110 310,190 268,266 190,308 110,264 68,190 116,112"
                    fill="var(--accent-primary-soft)"
                    stroke="var(--accent-primary)"
                    strokeWidth="1.6"
                    className="pointer-events-none"
                  />
                  <polygon
                    points="190,88 250,130 282,190 246,248 190,276 130,242 98,190 134,132"
                    fill="var(--accent-secondary-soft)"
                    stroke="var(--accent-secondary)"
                    strokeWidth="1.2"
                    strokeDasharray="4 4"
                    className="pointer-events-none"
                  />

                  <circle cx="190" cy="190" r="5" fill="var(--text-primary)" className="pointer-events-none" />

                  {ASTROLABE_COORDS.map((pt, idx) => {
                    const active = heroActiveIdx === idx
                    const dim = DIMENSIONS[idx]
                    return (
                      <g key={dim.id} className="pointer-events-none">
                        <text
                          x={pt.lx}
                          y={pt.ly}
                          textAnchor="middle"
                          dominantBaseline="central"
                          fontSize="10"
                          fontWeight="600"
                          fill={active ? 'var(--accent-primary)' : 'var(--text-muted)'}
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        >
                          {ROMAN_NUMERALS[idx]}
                        </text>
                      </g>
                    )
                  })}

                  {ASTROLABE_COORDS.map((pt, idx) => {
                    const active = heroActiveIdx === idx
                    const dim = DIMENSIONS[idx]
                    return (
                      <g
                        key={`btn-${dim.id}`}
                        role="button"
                        tabIndex={0}
                        aria-label={`Inspect ${dim.name}`}
                        onMouseEnter={() => setHeroActiveIdx(idx)}
                        onFocus={() => setHeroActiveIdx(idx)}
                        onClick={() => setHeroActiveIdx(idx)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault()
                            setHeroActiveIdx(idx)
                          }
                        }}
                        className="cursor-pointer outline-none"
                      >
                        <circle cx={pt.cx} cy={pt.cy} r="20" fill="rgba(0,0,0,0.01)" />
                        <circle
                          cx={pt.cx}
                          cy={pt.cy}
                          r={active ? 11 : 6.5}
                          fill={active ? 'var(--accent-primary-soft)' : 'transparent'}
                          stroke={active ? 'var(--accent-primary)' : 'transparent'}
                          strokeWidth="1.2"
                        />
                        <circle
                          cx={pt.cx}
                          cy={pt.cy}
                          r={active ? 5.5 : 4}
                          fill={
                            active
                              ? 'var(--accent-primary)'
                              : idx % 2 === 0
                                ? 'var(--accent-primary)'
                                : 'var(--accent-secondary)'
                          }
                        />
                      </g>
                    )
                  })}
                </svg>
              </div>

              <div className="mb-4 flex flex-wrap justify-center gap-1.5">
                {DIMENSIONS.map((dim, idx) => (
                  <button
                    key={`pill-${dim.id}`}
                    type="button"
                    onClick={() => setHeroActiveIdx(idx)}
                    aria-label={`Select Axis ${ROMAN_NUMERALS[idx]} ${dim.name}`}
                    className={`font-mono-num rounded-full border px-2.5 py-1 text-[10px] font-medium transition ${
                      heroActiveIdx === idx
                        ? 'btn-luxury-primary border-transparent'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--text-muted)] hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {ROMAN_NUMERALS[idx]}
                  </button>
                ))}
              </div>

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-num text-[11px] font-medium text-[var(--accent-primary)]">
                    AXIS {ROMAN_NUMERALS[heroActiveIdx]} &bull; {activeHeroDim.name}
                  </span>
                  <span className="text-[11px] text-[var(--text-muted)]">
                    {activeHeroDim.lowPoleLabel} &harr; {activeHeroDim.highPoleLabel}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {activeHeroDim.summary}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. PRIVATE REFLECTION WORKSPACE */}
      <UserDashboardSection mode="home" />

      {/* 3. EIGHT DIMENSIONS CURATED SPECIMEN GALLERY */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={LUXURY_VIEWPORT}
          className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-7 sm:flex-row sm:items-end"
        >
          <div>
            <span className="atelier-label text-[var(--accent-primary)]">
              The Architecture of Inner Habit
            </span>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
              Eight Dimensions of Everyday Behavior
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            Rather than compressing you into a four-letter box, INSIDE YOU observes how eight
            living axes balance and pull against each other across daily contexts.
          </p>
        </motion.div>

        {/* Active Dimension Detailed Plate + Asymmetric Gallery Cards */}
        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {DIMENSIONS.map((dim, idx) => {
            const isSelected = dim.id === inspectedDim.id
            const isHeroSpan = idx === 0 || idx === 7
            return (
              <button
                key={dim.id}
                type="button"
                onClick={() => setSelectedDimId(dim.id)}
                className={`group text-left transition duration-300 ${
                  isHeroSpan ? 'lg:col-span-6' : 'sm:col-span-1 lg:col-span-3'
                } editorial-surface flex flex-col justify-between rounded-2xl p-5 sm:p-6 ${
                  isSelected
                    ? 'border-[var(--border-accent)] bg-[var(--bg-card-hover)]'
                    : 'hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-hover)]'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <DimensionAbstractMotif dimId={dim.id} />
                    <span className="font-mono-num rounded-full border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-muted)]">
                      {ROMAN_NUMERALS[idx]}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-xl font-semibold text-[var(--text-primary)]">
                    {dim.name}
                  </h3>
                  <p className="mt-0.5 text-[11px] font-medium text-[var(--accent-primary)]">
                    {dim.lowPoleLabel} &harr; {dim.highPoleLabel}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {dim.summary}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-3.5">
                  {dim.explores.slice(0, isHeroSpan ? 4 : 2).map((topic) => (
                    <span
                      key={topic}
                      className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-2.5 py-0.5 text-[10px] text-[var(--text-muted)]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </button>
            )
          })}
        </div>

        {/* Interactive Research Context Callout for Selected Dimension */}
        <div className="editorial-elevated mt-5 flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border-accent)] p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="max-w-3xl">
            <div className="atelier-label text-[var(--accent-secondary)]">
              Dimension Lens &bull; {inspectedDim.name}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              {inspectedDim.researchContext}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigateTo('about')}
            className="btn-luxury-secondary inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
          >
            Read full science &amp; methodology
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>

      {/* 4. HOW IT WORKS: FOUR UNHURRIED STAGES */}
      <section
        id="how-it-works"
        className="border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]/65"
      >
        <div id="explore-experience" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="atelier-label text-[var(--accent-primary)]">How It Works</span>
              <h2 className="font-display mt-2 text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
                Four quiet stages—designed without urgency
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[var(--text-secondary)]">
              There are no right or wrong answers, no countdown clocks, and no hidden ideal
              personality type.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                num: '01',
                title: 'Reflect',
                subtitle: 'Settle into candid honesty',
                body: 'Pause across 50 thoughtfully worded statements, realistic life dilemmas, and behavioral habits—one calm screen at a time.',
              },
              {
                num: '02',
                title: 'Respond',
                subtitle: 'No right or wrong choices',
                body: 'Choose what reflects your actual tendencies rather than what sounds impressive. Every pole carries genuine value and trade-offs.',
              },
              {
                num: '03',
                title: 'Discover',
                subtitle: 'Transparent local computation',
                body: 'Reverse-scored weights, scenario dimensions, and response consistency are calculated instantaneously in browser memory.',
              },
              {
                num: '04',
                title: 'Understand',
                subtitle: 'Synthesis built for clarity',
                body: 'Explore your editorial dossier—examining archetypes, radar geometry, internal contradictions, and personalized prompts.',
              },
            ].map((stage, idx) => (
              <motion.div
                key={stage.num}
                variants={fadeUpVariant}
                initial="hidden"
                whileInView="visible"
                viewport={LUXURY_VIEWPORT}
                transition={{ delay: idx * 0.06 }}
                className="editorial-surface flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-baseline justify-between border-b border-[var(--border-subtle)] pb-3">
                    <span className="font-display text-3xl font-semibold text-[var(--accent-primary)]">
                      {stage.num}
                    </span>
                    <span className="atelier-label text-[var(--text-muted)]">Stage</span>
                  </div>
                  <h3 className="font-display mt-4 text-2xl font-semibold text-[var(--text-primary)]">
                    {stage.title}
                  </h3>
                  <div className="mt-0.5 text-xs font-medium text-[var(--accent-secondary)]">
                    {stage.subtitle}
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {stage.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHAT USERS RECEIVE: ARCHITECTURAL DOSSIER PREVIEW */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="atelier-label text-[var(--accent-secondary)]">
              The Completed Dossier
            </span>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
              Prepared like a personal psychological monograph
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              Every section responds dynamically to how your answers combine—preserving specific
              question evidence, situational contrast, and thoughtful restraint instead of flattering
              horoscopes.
            </p>
            <button
              type="button"
              onClick={() => navigateTo('intro')}
              className="btn-luxury-primary mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
            >
              Start the assessment
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-7">
            {[
              {
                index: 'I',
                icon: Compass,
                title: 'Personalized Personality Portrait',
                text: 'A dynamically synthesized archetype title drawn from how your strongest and quieter dimensions interact.',
              },
              {
                index: 'II',
                icon: Layers,
                title: 'Eight Dimension Scores',
                text: 'Editorial radar geometry paired with individual breakdown plates and verifiable answer cues.',
              },
              {
                index: 'III',
                icon: Sparkles,
                title: 'Strengths & Supporting Tendencies',
                text: 'Contextual advantages explaining where your temperament creates momentum and clarity.',
              },
              {
                index: 'IV',
                icon: Eye,
                title: 'Potential Blind Spots',
                text: 'Calm, respectful framing of common trade-offs and over-extensions under fatigue or urgency.',
              },
              {
                index: 'V',
                icon: GitCompare,
                title: 'Internal Tensions & Paradoxes',
                text: 'Articulates how seemingly opposite drives—such as autonomy and warmth—naturally coexist.',
              },
              {
                index: 'VI',
                icon: CheckCircle2,
                title: 'Behavioral Patterns & Reflection Prompts',
                text: 'Self-view vs. scenario divergence paired with tailored Reflection Room journaling prompts.',
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="editorial-surface rounded-2xl p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="font-mono-num text-[11px] text-[var(--text-muted)]">
                      PLATE {item.index}
                    </span>
                  </div>
                  <h3 className="font-display mt-3.5 text-lg font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.text}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 6. EXPLORATORY STUDIOS & CHARACTER MIRROR SHOWCASE */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="editorial-surface overflow-hidden rounded-3xl">
            <div className="grid h-full sm:grid-cols-12">
              <div className="relative min-h-[200px] sm:col-span-5">
                <img
                  src="./other-perspective.jpg"
                  alt="Reflective mirrors representing outward social perspective"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              </div>
              <div className="flex flex-col justify-between p-6 sm:col-span-7">
                <div>
                  <span className="atelier-label text-[var(--accent-secondary)]">
                    Perspective Lens
                  </span>
                  <h3 className="font-display mt-2 text-2xl font-semibold text-[var(--text-primary)]">
                    The Other Perspective
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    Answer 5, 10, 15, or 20 prompts through the eyes of someone who knows you well,
                    then triangulate self-description, outward impression, and scenario habits.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigateTo('other-perspective')}
                  className="btn-luxury-accent mt-5 inline-flex w-fit items-center gap-1.5 rounded-full px-4.5 py-2 text-xs font-semibold"
                >
                  Open Studio
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="editorial-surface flex flex-col justify-between rounded-3xl p-6 sm:p-8">
            <div>
              <span className="atelier-label text-[var(--accent-primary)]">Interactive Lab</span>
              <h3 className="font-display mt-2 text-2xl font-semibold text-[var(--text-primary)]">
                Decision Simulator
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                Step through 5, 10, 15, or 20 realistic everyday dilemmas to inspect real-world
                trade-offs and dimension pulls freely without touching your scored assessment.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigateTo('simulator')}
              className="btn-luxury-secondary mt-6 inline-flex w-fit items-center gap-1.5 rounded-full px-4.5 py-2.5 text-xs font-semibold"
            >
              Try Decision Simulator
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* CHARACTER MIRROR SHOWCASE */}
        <div className="editorial-elevated mt-6 overflow-hidden rounded-3xl border border-[var(--border-accent)] p-6 sm:p-9">
          <div className="grid items-center gap-6 md:grid-cols-12">
            <div className="md:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                <Sparkles className="h-3.5 w-3.5" />
                Character Mirror
              </div>
              <h3 className="font-display mt-3 text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
                Which fictional world reflects your personality?
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                Discover the fictional characters, superheroes and mythological figures whose
                personalities share similarities with yours. Compare patterns across{' '}
                {ALL_CHARACTERS.length} curated portraits in Movies, Superheroes, and Hindu
                Mythology.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 md:col-span-4 md:justify-end">
              <button
                type="button"
                onClick={() => navigateTo('character-mirror')}
                className="btn-luxury-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold tracking-wide"
              >
                Explore Character Mirror
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. LOCAL-FIRST PRIVACY ARCHITECTURE */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="editorial-surface rounded-3xl p-7 sm:p-11">
          <div className="grid items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-8">
              <div className="atelier-label inline-flex items-center gap-2 text-[var(--accent-secondary)]">
                <Lock className="h-3.5 w-3.5" />
                Privacy by Architecture
              </div>
              <h2 className="font-display mt-2.5 text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
                Your reflections remain strictly inside your browser
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                INSIDE YOU requires no sign-up, sends zero individual responses to external servers,
                and computes every score locally on your device. Answers persist quietly in browser
                LocalStorage unless you choose to export a report, wipe your workspace, or generate
                an opt-in summary link containing only your eight numeric scores.
              </p>
            </div>
            <div className="flex flex-col gap-3 md:col-span-4 md:items-end">
              <button
                type="button"
                onClick={() => navigateTo('privacy')}
                className="btn-luxury-secondary inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold tracking-wide"
              >
                Read Privacy Details
                <ArrowRight className="h-4 w-4" />
              </button>
              <span className="text-[11px] text-[var(--text-muted)]">
                Zero tracking &bull; Zero registration
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
