import { ArrowRight, BookOpen, CheckCircle2, Info, Layers, ShieldAlert } from 'lucide-react'
import { DIMENSIONS } from '../data/dimensions.ts'
import { navigateTo } from '../utils/router.ts'

export function AboutPage() {
  return (
    <div className="ambient-backdrop">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="max-w-3xl">
          <span className="atelier-label text-[var(--accent-primary)]">
            The Science &amp; Methodology
          </span>
          <h1 className="font-display mt-2.5 text-3xl font-semibold text-[var(--text-primary)] sm:text-5xl">
            About the INSIDE YOU Framework
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            INSIDE YOU is crafted as a thoughtful self-reflection instrument mapping how you process
            ideas, sustain social energy, regulate emotions, make judgments, pursue goals, relate
            with others, adapt to change, and observe yourself.
          </p>
        </div>

        {/* Scientific Context Notice */}
        <div className="editorial-elevated mt-8 rounded-3xl border border-[var(--border-accent)] border-l-4 border-l-[var(--accent-primary)] p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <Info className="mt-1 h-5 w-5 shrink-0 text-[var(--accent-primary)]" />
            <div>
              <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                Distinction Between Academic Research &amp; Custom Dimensions
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                Academic trait psychology—most notably the{' '}
                <strong className="text-[var(--text-primary)]">Big Five (Five-Factor Model)</strong>{' '}
                covering Openness, Conscientiousness, Extraversion, Agreeableness, and Emotional
                Stability—served as a conceptual reference when designing prompts and balancing
                forward and reverse-keyed wording.
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                However,{' '}
                <strong className="text-[var(--text-primary)]">
                  INSIDE YOU’s eight dimensions are a custom product architecture
                </strong>{' '}
                built exclusively for personal introspection. They are{' '}
                <strong className="text-[var(--text-primary)]">not</strong> a clinically
                validated psychometric instrument, and results should never be used as medical,
                hiring, or academic selection criteria.
              </p>
            </div>
          </div>
        </div>

        {/* Question Structure */}
        <section className="mt-14">
          <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
            How the 50 Prompts Are Composed
          </h2>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Layers,
                count: '20 Prompts',
                title: 'Agreement-Scale Statements',
                desc: 'Five-point scales ranging from Strongly Disagree to Strongly Agree, mixing forward and reverse-scored wording to reduce acquiescence bias.',
              },
              {
                icon: BookOpen,
                count: '20 Prompts',
                title: 'Realistic Everyday Scenarios',
                desc: 'Grounded situations across collaboration, disagreement, ambiguity, critique, and shifting plans—each carrying multi-dimensional trade-offs.',
              },
              {
                icon: CheckCircle2,
                count: '10 Prompts',
                title: 'Habit Reflection',
                desc: 'Frequency-based items examining how often subtle tendencies—like pausing before reacting or following through—show up in daily life.',
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="editorial-surface rounded-3xl p-6">
                  <div className="flex items-center justify-between">
                    <Icon className="h-5 w-5 text-[var(--accent-primary)]" />
                    <span className="font-mono-num rounded-full border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3 py-0.5 text-xs font-medium text-[var(--text-muted)]">
                      {item.count}
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-xl font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Scoring Transparency */}
        <section className="mt-14">
          <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
            Scoring Architecture &amp; Quality Indicators
          </h2>
          <div className="editorial-surface mt-5 space-y-6 rounded-3xl p-6 sm:p-8">
            <div>
              <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                Weighted 0–100 Normalization
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                Each dimension divides your obtained weighted sum by its maximum possible weighted
                sum across contributing items, normalized from 0 to 100. Lower scores are not
                deficits and higher scores are not superior—both ends express meaningful behavioral
                trade-offs (for example, rapid instinct versus deliberate forecasting, or quiet
                solitude versus group momentum).
              </p>
            </div>

            <div className="grid gap-5 border-t border-[var(--border-subtle)] pt-6 md:grid-cols-3">
              <div>
                <h4 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                  01. Completeness
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  Tracks coverage across all 50 prompts so incomplete inputs never masquerade as
                  finished psychological dossiers.
                </p>
              </div>
              <div>
                <h4 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                  02. Internal Consistency
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  Examines paired items across phrasing angles. Divergence is explained as context
                  adaptability rather than dishonesty.
                </p>
              </div>
              <div>
                <h4 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                  03. Interpretive Confidence
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  Surfaces differentiation cues (gently flagging uniform neutral selections as
                  tentative) without fabricating statistical validity.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Eight Dimensions Reference */}
        <section className="mt-14">
          <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
            The Eight Dimensions &amp; Literature Roots
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {DIMENSIONS.map((dim) => (
              <div key={dim.id} className="editorial-surface rounded-3xl p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                    {dim.name}
                  </h3>
                  <span className="text-[11px] font-medium text-[var(--accent-primary)]">
                    {dim.lowPoleLabel} &harr; {dim.highPoleLabel}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {dim.summary}
                </p>
                <p className="mt-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-3.5 text-xs leading-relaxed text-[var(--text-muted)]">
                  {dim.researchContext}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Responsible Use */}
        <section className="editorial-elevated mt-12 rounded-3xl border border-[var(--border-accent)] p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <ShieldAlert className="mt-1 h-5 w-5 shrink-0 text-[var(--accent-secondary)]" />
            <div>
              <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                Responsible Self-Reflection Charter
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                Human habits evolve across seasons, responsibilities, and stress levels. Treat
                your INSIDE YOU dossier as a mirror for calm curiosity—never as a fixed label,
                clinical assessment, or gatekeeper evaluating other people.
              </p>
              <button
                type="button"
                onClick={() => navigateTo('intro')}
                className="btn-luxury-primary mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold tracking-wide"
              >
                Open Assessment Introduction
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
