import { motion } from 'framer-motion'
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Compass,
  Eye,
  Flame,
  HeartHandshake,
  Layers,
  Lock,
  RefreshCw,
  Scale,
  Sparkles,
  Users,
} from 'lucide-react'
import { DIMENSIONS } from '../data/dimensions.ts'
import { ALL_CHARACTERS } from '../data/characterMirror/index.ts'
import { UserDashboardSection } from '../components/UserDashboardSection.tsx'
import { useAssessment } from '../context/useAssessment.ts'
import type { DimensionId } from '../types/assessment.ts'
import { navigateTo } from '../utils/router.ts'

const DIMENSION_ICONS: Record<DimensionId, typeof Brain> = {
  cognitive_style: Brain,
  social_orientation: Users,
  emotional_patterns: Sparkles,
  decision_making: Scale,
  motivation: Flame,
  interpersonal_tendencies: HeartHandshake,
  adaptability: RefreshCw,
  self_perception: Eye,
}

export function LandingPage() {
  const { answeredCount, totalQuestions, hasInProgressSession, scoring } = useAssessment()

  const scrollToHowItWorks = () => {
    const el = document.getElementById('how-it-works')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="ambient-backdrop">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[var(--border-subtle)]">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] px-3.5 py-1 text-xs font-medium tracking-wide text-[var(--accent-primary)]">
              <Compass className="h-3.5 w-3.5" />
              Deep Personality Exploration Platform
            </div>

            <div className="mt-6">
              <span className="font-display block text-xs font-bold uppercase tracking-[0.28em] text-[var(--text-muted)]">
                INSIDE YOU
              </span>
              <h1 className="font-display mt-3 text-4xl font-bold leading-[1.1] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.5rem]">
                How well do you really know yourself?
              </h1>
            </div>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              Explore the patterns behind your decisions, emotions, relationships and thoughts
              through a carefully designed personality assessment.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => navigateTo('intro')}
                className="inline-flex items-center gap-2.5 rounded-xl bg-[var(--accent-primary)] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-primary-strong)]"
              >
                Begin your journey
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={scrollToHowItWorks}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-5 py-3.5 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--border-accent)] hover:bg-[var(--bg-card)]"
              >
                Explore how it works
              </button>
            </div>

            {(hasInProgressSession || scoring.canGenerateReport) && (
              <div className="mt-6 inline-flex flex-wrap items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 px-4 py-2.5 text-xs text-[var(--text-secondary)]">
                {scoring.canGenerateReport ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-[var(--accent-secondary)]" />
                    <span>Completed assessment saved on this device ({totalQuestions}/{totalQuestions}).</span>
                    <button
                      type="button"
                      onClick={() => navigateTo('results')}
                      className="font-semibold text-[var(--accent-secondary)] underline-offset-4 hover:underline"
                    >
                      Open your report
                    </button>
                  </>
                ) : (
                  <>
                    <span>
                      In-progress session detected ({answeredCount} of {totalQuestions} answered).
                    </span>
                    <button
                      type="button"
                      onClick={() => navigateTo('assessment')}
                      className="font-semibold text-[var(--accent-primary)] underline-offset-4 hover:underline"
                    >
                      Resume where you left off
                    </button>
                  </>
                )}
              </div>
            )}

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[var(--border-subtle)] pt-7 sm:max-w-lg">
              <div>
                <div className="font-display text-xl font-bold text-[var(--text-primary)]">50</div>
                <div className="mt-0.5 text-xs text-[var(--text-muted)]">
                  Curated scenarios &amp; prompts
                </div>
              </div>
              <div>
                <div className="font-display text-xl font-bold text-[var(--text-primary)]">8</div>
                <div className="mt-0.5 text-xs text-[var(--text-muted)]">
                  Interacting dimensions
                </div>
              </div>
              <div>
                <div className="font-display text-xl font-bold text-[var(--text-primary)]">
                  100%
                </div>
                <div className="mt-0.5 text-xs text-[var(--text-muted)]">
                  Private browser scoring
                </div>
              </div>
            </div>
          </motion.div>

          {/* Editorial Geometric Constellation Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="editorial-surface relative overflow-hidden rounded-3xl p-7 sm:p-8">
              <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                <span className="uppercase tracking-[0.16em]">Pattern Architecture</span>
                <span className="text-[var(--accent-secondary)]">8 Dimensions</span>
              </div>

              <div className="my-6 flex items-center justify-center">
                <svg
                  viewBox="0 0 320 320"
                  className="h-64 w-64 sm:h-72 sm:w-72"
                  role="img"
                  aria-label="Geometric eight-dimension personality constellation diagram"
                >
                  <circle
                    cx="160"
                    cy="160"
                    r="128"
                    fill="none"
                    stroke="var(--border-subtle)"
                    strokeDasharray="4 6"
                  />
                  <circle
                    cx="160"
                    cy="160"
                    r="90"
                    fill="none"
                    stroke="var(--border-subtle)"
                  />
                  <circle
                    cx="160"
                    cy="160"
                    r="52"
                    fill="none"
                    stroke="var(--border-subtle)"
                  />
                  {DIMENSIONS.map((dim, idx) => {
                    const angle = (idx * Math.PI * 2) / 8 - Math.PI / 2
                    const xOuter = 160 + Math.cos(angle) * 128
                    const yOuter = 160 + Math.sin(angle) * 128
                    return (
                      <line
                        key={dim.id}
                        x1="160"
                        y1="160"
                        x2={xOuter}
                        y2={yOuter}
                        stroke="var(--border-subtle)"
                        strokeWidth="1"
                      />
                    )
                  })}
                  <polygon
                    points="160,54 226,96 254,160 220,224 160,256 96,218 70,160 104,102"
                    fill="rgba(142, 125, 248, 0.14)"
                    stroke="var(--accent-primary)"
                    strokeWidth="2"
                  />
                  <polygon
                    points="160,78 210,114 236,160 202,208 160,232 114,202 92,160 120,116"
                    fill="rgba(86, 207, 225, 0.08)"
                    stroke="var(--accent-secondary)"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                  {[
                    [160, 54],
                    [226, 96],
                    [254, 160],
                    [220, 224],
                    [160, 256],
                    [96, 218],
                    [70, 160],
                    [104, 102],
                  ].map(([cx, cy], i) => (
                    <circle
                      key={i}
                      cx={cx}
                      cy={cy}
                      r="4.5"
                      fill={i % 2 === 0 ? 'var(--accent-primary)' : 'var(--accent-secondary)'}
                    />
                  ))}
                  <circle cx="160" cy="160" r="5" fill="var(--text-primary)" />
                </svg>
              </div>

              <div className="space-y-2 border-t border-[var(--border-subtle)] pt-5">
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  A journey into the patterns that make you who you are.
                </p>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  No countdown timer, no rigid labels, and no test-like pressure—just realistic
                  reflection on how you think, feel, decide, and connect.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* USER DASHBOARD & REFLECTION PROFILE */}
      <UserDashboardSection mode="home" />

      {/* EIGHT DIMENSIONS PREVIEW */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-22">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-secondary)]">
              The Framework
            </span>
            <h2 className="font-display mt-2 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              Eight Dimensions of Everyday Behavior
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--text-secondary)]">
            Rather than sorting you into a fixed box, INSIDE YOU maps how these eight dimensions
            combine across contexts.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DIMENSIONS.map((dim) => {
            const Icon = DIMENSION_ICONS[dim.id]
            return (
              <div
                key={dim.id}
                className="editorial-surface group rounded-2xl p-5 transition hover:border-[var(--border-accent)] hover:bg-[var(--bg-card-hover)]"
              >
                <div className="flex items-center justify-between">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl"
                    style={{ backgroundColor: `${dim.accentHex}1f`, color: dim.accentHex }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-[11px] font-medium text-[var(--text-muted)]">
                    0–100 scale
                  </span>
                </div>

                <h3 className="font-display mt-4 text-base font-semibold text-[var(--text-primary)]">
                  {dim.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {dim.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {dim.explores.slice(0, 3).map((topic) => (
                    <span
                      key={topic}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] text-[var(--text-muted)]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={() => navigateTo('about')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-primary)] transition hover:underline"
          >
            Read methodology &amp; Big Five context
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="border-y border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-22">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-primary)]">
              How It Works
            </span>
            <h2 className="font-display mt-2 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              Thoughtful exploration in three unhurried stages
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Reflect Across 50 Varied Prompts',
                body: 'Move one prompt at a time through agreement statements, realistic daily scenarios, and behavioral reflection questions—with automatic progress saving and no timers.',
              },
              {
                step: '02',
                title: 'Local Multi-Dimensional Scoring',
                body: 'A transparent scoring engine evaluates reverse-keyed items, weighted cross-dimension answers, completeness, and context consistency directly inside your browser.',
              },
              {
                step: '03',
                title: 'Combination-Based Profile',
                body: 'Instead of assigning one rigid label, the report synthesizes how your top tendencies, quieter poles, strengths, blind spots, and tensions interact.',
              },
            ].map((item) => (
              <div key={item.step} className="editorial-surface rounded-2xl p-6">
                <span className="font-display text-xs font-bold tracking-[0.2em] text-[var(--accent-secondary)]">
                  STEP {item.step}
                </span>
                <h3 className="font-display mt-3 text-lg font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT YOU RECEIVE */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-22">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-secondary)]">
              What You Receive
            </span>
            <h2 className="font-display mt-2 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              A detailed portrait built for honest reflection
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              Every section of your report responds dynamically to the actual choices you make—including
              where your habits reinforce each other and where different situations pull you in
              different directions.
            </p>
            <button
              type="button"
              onClick={() => navigateTo('intro')}
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-primary-strong)]"
            >
              Start exploring
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {[
              {
                icon: Layers,
                title: 'Combination Archetype & Overview',
                text: 'An editorial archetype title and narrative synthesized from how your strongest and quieter tendencies interact.',
              },
              {
                icon: Compass,
                title: '8-Dimension Radar & Cards',
                text: 'Visual profile radar plus individual dimension cards showing scores, explanations, and supporting answer cues.',
              },
              {
                icon: Sparkles,
                title: 'Strengths & Honest Blind Spots',
                text: 'Natural advantages balanced gently with realistic trade-offs to watch for under pressure.',
              },
              {
                icon: Scale,
                title: 'Internal Contradictions & Next Steps',
                text: 'Highlights nuanced pulls across contexts alongside practical weekly reflection experiments.',
              },
            ].map((feature) => {
              const Icon = feature.icon
              return (
                <div key={feature.title} className="editorial-surface rounded-2xl p-5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="font-display mt-3.5 text-base font-semibold text-[var(--text-primary)]">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {feature.text}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* OPTIONAL PERSPECTIVE & SIMULATOR MODULES */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="editorial-surface overflow-hidden rounded-3xl">
            <div className="grid h-full sm:grid-cols-12">
              <div className="relative min-h-[180px] sm:col-span-5">
                <img
                  src="./other-perspective.jpg"
                  alt="Reflective mirrors representing how others view your behavior"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between p-6 sm:col-span-7">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-secondary)]">
                    Additional Lens
                  </span>
                  <h3 className="font-display mt-1.5 text-xl font-bold text-[var(--text-primary)]">
                    The Other Perspective
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    What might someone who knows you notice about you? Pick a 5, 10, 15, or
                    20-prompt session from an outside observer’s angle and triangulate self-view,
                    expected impression, and situational patterns.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigateTo('other-perspective')}
                  className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-xl border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] px-4 py-2 text-xs font-semibold text-[var(--accent-primary)] transition hover:opacity-90"
                >
                  Explore Other Perspective
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="editorial-surface flex flex-col justify-between rounded-3xl p-6 sm:p-8">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                Interactive Sandbox
              </span>
              <h3 className="font-display mt-1.5 text-xl font-bold text-[var(--text-primary)]">
                Decision Simulator
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                Choose a 5, 10, 15, or 20-dilemma exploration session—testing realistic everyday
                choices to observe which tendencies and trade-offs they reflect without touching
                your scored assessment.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigateTo('simulator')}
              className="mt-6 inline-flex w-fit items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-accent)]"
            >
              Try Decision Simulator
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* CHARACTER MIRROR SHOWCASE CARD */}
        <div className="editorial-surface mt-6 overflow-hidden rounded-3xl border border-[var(--border-accent)] p-6 sm:p-8">
          <div className="grid items-center gap-6 md:grid-cols-12">
            <div className="md:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                <Sparkles className="h-3.5 w-3.5" />
                Character Mirror
              </div>
              <h3 className="font-display mt-3 text-2xl font-bold text-[var(--text-primary)]">
                Which fictional world reflects your personality?
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                Discover the fictional characters, superheroes and mythological figures whose
                personalities share similarities with yours. Compare patterns across{' '}
                {ALL_CHARACTERS.length} curated portraits in Movies, Superheroes, and Hindu Mythology.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 md:col-span-4 md:justify-end">
              <button
                type="button"
                onClick={() => navigateTo('character-mirror')}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[var(--accent-primary-strong)]"
              >
                Explore Character Mirror
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* PRIVACY EXPLANATION */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="editorial-surface rounded-3xl p-7 sm:p-10">
          <div className="grid items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-8">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-secondary)]">
                <Lock className="h-4 w-4" />
                Privacy First by Architecture
              </div>
              <h2 className="font-display mt-2 text-2xl font-bold text-[var(--text-primary)]">
                Your reflections never leave your browser
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                INSIDE YOU requires no account, sends zero individual answers to external servers,
                and calculates every score locally on your device. Progress is saved in browser
                LocalStorage so refreshing never loses your place, and you can export or wipe all
                data anytime.
              </p>
            </div>
            <div className="flex flex-col gap-3 md:col-span-4 md:items-end">
              <button
                type="button"
                onClick={() => navigateTo('privacy')}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--border-accent)]"
              >
                Read Privacy Details
                <ArrowRight className="h-4 w-4" />
              </button>
              <span className="text-xs text-[var(--text-muted)]">
                Zero tracking &bull; Zero registration
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
