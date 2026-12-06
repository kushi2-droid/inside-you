import { ShieldCheck } from 'lucide-react'
import { buildHashHref, navigateTo } from '../utils/router.ts'

export function Footer() {
  return (
    <footer className="no-print border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="font-display text-sm font-bold tracking-[0.16em] text-[var(--text-primary)]">
              INSIDE YOU
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
              A quiet, browser-local personality exploration platform designed for thoughtful
              self-reflection across thinking, emotion, motivation, and connection.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1 text-xs text-[var(--text-secondary)]">
              <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
              100% browser-local calculation — no account required
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Explore
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li>
                  <a
                    href={buildHashHref('landing')}
                    onClick={(e) => {
                      e.preventDefault()
                      navigateTo('landing')
                    }}
                    className="text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href={buildHashHref('intro')}
                    onClick={(e) => {
                      e.preventDefault()
                      navigateTo('intro')
                    }}
                    className="text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                  >
                    Start Assessment
                  </a>
                </li>
                <li>
                  <a
                    href={buildHashHref('character-mirror')}
                    onClick={(e) => {
                      e.preventDefault()
                      navigateTo('character-mirror')
                    }}
                    className="text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                  >
                    Character Mirror
                  </a>
                </li>
                <li>
                  <a
                    href={buildHashHref('other-perspective')}
                    onClick={(e) => {
                      e.preventDefault()
                      navigateTo('other-perspective')
                    }}
                    className="text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                  >
                    The Other Perspective
                  </a>
                </li>
                <li>
                  <a
                    href={buildHashHref('simulator')}
                    onClick={(e) => {
                      e.preventDefault()
                      navigateTo('simulator')
                    }}
                    className="text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                  >
                    Decision Simulator
                  </a>
                </li>
                <li>
                  <a
                    href={buildHashHref('results')}
                    onClick={(e) => {
                      e.preventDefault()
                      navigateTo('results')
                    }}
                    className="text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                  >
                    Results Workspace
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Methodology
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li>
                  <a
                    href={buildHashHref('about')}
                    onClick={(e) => {
                      e.preventDefault()
                      navigateTo('about')
                    }}
                    className="text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                  >
                    About the Assessment
                  </a>
                </li>
                <li>
                  <a
                    href={buildHashHref('privacy')}
                    onClick={(e) => {
                      e.preventDefault()
                      navigateTo('privacy')
                    }}
                    className="text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                  >
                    Privacy & Local Data
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Responsible Use
              </h4>
              <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                Designed strictly for personal self-reflection. Not a clinical, diagnostic,
                hiring, or academic evaluation tool.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <span>INSIDE YOU — Deep Personality Exploration Platform</span>
          <span>All scoring runs locally in your browser.</span>
        </div>
      </div>
    </footer>
  )
}
