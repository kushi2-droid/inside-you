import { ArrowRight, BookOpen, CheckCircle2, Info, Layers, ShieldAlert } from 'lucide-react'
import { DIMENSIONS } from '../data/dimensions.ts'
import { navigateTo } from '../utils/router.ts'

export function AboutPage() {
  return (
    <div className="ambient-backdrop">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-secondary)]">
            Framework &amp; Methodology
          </span>
          <h1 className="font-display mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            About the INSIDE YOU Assessment
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            INSIDE YOU is designed as an accessible self-reflection instrument exploring how you
            process ideas, navigate social energy, steady emotions, make choices, pursue goals,
            handle relationships, adapt to change, and observe yourself.
          </p>
        </div>

        {/* Scientific Context Notice */}
        <div className="editorial-surface mt-8 rounded-2xl border-l-4 border-l-[var(--accent-primary)] p-6">
          <div className="flex items-start gap-3.5">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-primary)]" />
            <div>
              <h2 className="font-display text-base font-semibold text-[var(--text-primary)]">
                Distinction Between Established Research and Custom Dimensions
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                Academic personality psychology—most notably the{' '}
                <strong className="text-[var(--text-primary)]">Big Five (Five-Factor Model)</strong>{' '}
                covering Openness, Conscientiousness, Extraversion, Agreeableness, and Emotional
                Stability—served as a conceptual reference when authoring our prompts and balancing
                positive and reverse-keyed wording.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                However, <strong className="text-[var(--text-primary)]">INSIDE YOU’s eight dimensions
                are a custom product framework</strong> created specifically for personal reflection.
                They are <strong className="text-[var(--text-primary)]">not</strong> a clinically
                validated psychological test, and scores should never be treated as diagnostic
                measurements or used for medical, hiring, or admissions decisions.
              </p>
            </div>
          </div>
        </div>

        {/* Question Formats */}
        <section className="mt-12">
          <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
            How the 50 Prompts Are Structured
          </h2>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Layers,
                count: '20 Prompts',
                title: 'Agreement-Scale Statements',
                desc: 'Five-point scales ranging from Strongly Disagree to Strongly Agree, mixing forward and reverse-scored phrasing to reduce one-sided answering bias.',
              },
              {
                icon: BookOpen,
                count: '20 Prompts',
                title: 'Realistic Situational Choices',
                desc: 'Everyday scenarios across collaboration, conflict, uncertainty, critique, and plans falling apart—where multiple options carry distinct multi-dimensional trade-offs.',
              },
              {
                icon: CheckCircle2,
                count: '10 Prompts',
                title: 'Behavioral Reflection',
                desc: 'Frequency-based reflection items asking how often specific patterns—such as pausing before reacting or aligning actions with intentions—occur in practice.',
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="editorial-surface rounded-2xl p-6">
                  <div className="flex items-center justify-between">
                    <Icon className="h-5 w-5 text-[var(--accent-secondary)]" />
                    <span className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 text-xs font-medium text-[var(--text-muted)]">
                      {item.count}
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-base font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Scoring Transparency */}
        <section className="mt-12">
          <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
            How Scoring &amp; Quality Indicators Work
          </h2>
          <div className="editorial-surface mt-5 space-y-5 rounded-2xl p-6 sm:p-7">
            <div>
              <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                Weighted 0–100 Normalization
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                Each dimension is calculated independently by dividing your obtained weighted points
                by the maximum possible weighted points across its contributing prompts, scaled from
                0 to 100. Lower scores are not “bad” and higher scores are not “better”—each end of a
                spectrum reflects a meaningful trade-off (for instance, intuitive speed versus
                methodical forecasting, or solitary focus versus group energy).
              </p>
            </div>

            <div className="grid gap-4 border-t border-[var(--border-subtle)] pt-5 md:grid-cols-3">
              <div>
                <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                  1. Response Completeness
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  Tracks how many of the 50 prompts and each dimension’s items were answered. Final
                  reports require complete coverage so partial inputs do not create misleading
                  profiles.
                </p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                  2. Internal Consistency
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  Compares related pairs across phrasings and scenarios. Differences are surfaced as
                  context-dependent variation—not treated as dishonesty.
                </p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                  3. Interpretive Basis
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  Checks answer completeness and differentiation (e.g., flagging flat all-neutral
                  responding as tentative) without making unsupported statistical claims.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Eight Dimensions Reference */}
        <section className="mt-12">
          <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
            The Eight Dimensions &amp; Research Context
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {DIMENSIONS.map((dim) => (
              <div key={dim.id} className="editorial-surface rounded-2xl p-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                    {dim.name}
                  </h3>
                  <span className="text-xs font-medium text-[var(--text-muted)]">
                    {dim.lowPoleLabel} ↔ {dim.highPoleLabel}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {dim.summary}
                </p>
                <p className="mt-3 rounded-xl bg-[var(--bg-subtle)] p-3 text-xs leading-relaxed text-[var(--text-muted)]">
                  {dim.researchContext}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Responsible Use */}
        <section className="editorial-surface mt-12 rounded-2xl p-6 sm:p-7">
          <div className="flex items-start gap-3.5">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-secondary)]" />
            <div>
              <h2 className="font-display text-base font-semibold text-[var(--text-primary)]">
                Responsible Self-Reflection Guidelines
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                Personality tendencies shift across seasons of life, stress levels, and contexts.
                Treat your report as an invitation to notice habits and ask useful questions—not as a
                permanent label, clinical diagnosis, or tool for evaluating other people in hiring or
                academic decisions.
              </p>
              <button
                type="button"
                onClick={() => navigateTo('intro')}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-primary-strong)]"
              >
                Go to Assessment Introduction
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
