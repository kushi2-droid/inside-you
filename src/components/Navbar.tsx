import { Menu, Moon, Sun, X } from 'lucide-react'
import { useState } from 'react'
import { useAssessment } from '../context/useAssessment.ts'
import { buildHashHref, navigateTo, type AppRoute } from '../utils/router.ts'

interface NavbarProps {
  currentRoute: AppRoute
}

export function Navbar({ currentRoute }: NavbarProps) {
  const { answeredCount, totalQuestions, scoring, theme, toggleTheme } = useAssessment()
  const [mobileOpen, setMobileOpen] = useState(false)

  const navItems: Array<{ label: string; route: AppRoute }> = [
    { label: 'Home', route: 'landing' },
    { label: 'Character Mirror', route: 'character-mirror' },
    { label: 'Other Perspective', route: 'other-perspective' },
    { label: 'Simulator', route: 'simulator' },
    { label: 'Framework', route: 'about' },
    { label: 'Privacy', route: 'privacy' },
  ]

  if (scoring.canGenerateReport) {
    navItems.push({ label: 'Your Report', route: 'results' })
  }

  const handleNav = (route: AppRoute) => {
    setMobileOpen(false)
    navigateTo(route)
  }

  const ctaLabel =
    answeredCount === totalQuestions
      ? 'View Results'
      : answeredCount > 0
        ? `Resume (${answeredCount}/${totalQuestions})`
        : 'Begin Assessment'

  const ctaRoute: AppRoute =
    answeredCount === totalQuestions
      ? 'results'
      : answeredCount > 0
        ? 'assessment'
        : 'intro'

  return (
    <header className="editorial-glass no-print sticky top-0 z-40">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href={buildHashHref('landing')}
          onClick={(e) => {
            e.preventDefault()
            handleNav('landing')
          }}
          className="group flex items-center gap-3 text-left"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] transition group-hover:scale-105">
            <span className="relative flex h-4 w-4 items-center justify-center">
              <span className="absolute h-4 w-4 rounded-full border border-[var(--accent-secondary)] opacity-75" />
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--text-primary)]" />
            </span>
          </span>
          <span>
            <span className="font-display block text-sm font-bold tracking-[0.16em] text-[var(--text-primary)]">
              INSIDE YOU
            </span>
            <span className="hidden text-[11px] text-[var(--text-muted)] sm:block">
              Personality Exploration
            </span>
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const active = currentRoute === item.route
            return (
              <a
                key={item.route}
                href={buildHashHref(item.route)}
                onClick={(e) => {
                  e.preventDefault()
                  handleNav(item.route)
                }}
                className={`rounded-lg px-2.5 py-2 text-xs font-medium whitespace-nowrap transition lg:px-3 lg:text-sm ${
                  active
                    ? 'bg-[var(--accent-primary-soft)] text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] transition hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => handleNav(ctaRoute)}
            className="hidden rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--accent-primary-strong)] sm:inline-flex"
          >
            {ctaLabel}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-primary)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const active = currentRoute === item.route
              return (
                <a
                  key={item.route}
                  href={buildHashHref(item.route)}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNav(item.route)
                  }}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                    active
                      ? 'bg-[var(--accent-primary-soft)] text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  {item.label}
                </a>
              )
            })}
            <button
              type="button"
              onClick={() => handleNav(ctaRoute)}
              className="mt-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-primary-strong)]"
            >
              {ctaLabel}
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
