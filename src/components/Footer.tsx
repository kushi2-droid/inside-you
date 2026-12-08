import { ShieldCheck } from 'lucide-react'
import { buildHashHref, navigateTo } from '../utils/router.ts'

export function Footer() {
  return (
    <footer className="no-print border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="font-display text-lg font-semibold tracking-[0.18em] text-[var(--text-primary)] uppercase">
              Inside You
            </div>
            <div className="mt-0.5 text-xs italic text-[var(--accent-primary)]">
              The Art of Understanding Yourself
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
              A quiet, browser-local psychological reflection instrument mapping how cognition,
              social energy, emotion, judgment, and identity interact over time.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-1.5 text-xs text-[var(--text-secondary)]">
              <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
              100% browser-local calculation — zero accounts
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h4 className="atelier-label text-[var(--text-muted)]">Discover</h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  { label: 'Home Atelier', route: 'landing' as const },
                  { label: 'Begin Assessment', route: 'intro' as const },
                  { label: 'Character Mirror', route: 'character-mirror' as const },
                  { label: 'The Other Perspective', route: 'other-perspective' as const },
                  { label: 'Decision Simulator', route: 'simulator' as const },
                  { label: 'Results Dossier', route: 'results' as const },
                ].map((link) => (
                  <li key={link.route}>
                    <a
                      href={buildHashHref(link.route)}
                      onClick={(e) => {
                        e.preventDefault()
                        navigateTo(link.route)
                      }}
                      className="text-[var(--text-secondary)] transition hover:text-[var(--accent-primary)]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="atelier-label text-[var(--text-muted)]">Architecture</h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href={buildHashHref('about')}
                    onClick={(e) => {
                      e.preventDefault()
                      navigateTo('about')
                    }}
                    className="text-[var(--text-secondary)] transition hover:text-[var(--accent-primary)]"
                  >
                    The Science &amp; Method
                  </a>
                </li>
                <li>
                  <a
                    href={buildHashHref('privacy')}
                    onClick={(e) => {
                      e.preventDefault()
                      navigateTo('privacy')
                    }}
                    className="text-[var(--text-secondary)] transition hover:text-[var(--accent-primary)]"
                  >
                    About &amp; Privacy Control
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h4 className="atelier-label text-[var(--text-muted)]">Responsible Scope</h4>
              <p className="mt-4 text-xs leading-relaxed text-[var(--text-muted)]">
                Created solely for unhurried personal self-reflection. Not a clinical diagnosis,
                hiring screen, or diagnostic measure.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <span>INSIDE YOU — Digital Psychology &amp; Self-Discovery Atelier</span>
          <span>Local-first storage &bull; Private by architecture</span>
        </div>
      </div>
    </footer>
  )
}
