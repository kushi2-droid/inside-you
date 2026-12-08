import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Compass, Eye, Layers, Menu, Moon, Shield, Sparkles, Sun, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useAssessment } from '../context/useAssessment.ts'
import { QUICK_TRANSITION } from '../utils/motion.ts'
import { buildHashHref, navigateTo, type AppRoute } from '../utils/router.ts'

interface NavbarProps {
  currentRoute: AppRoute
}

const DISCOVER_ITEMS: Array<{
  route: AppRoute
  title: string
  subtitle: string
  icon: typeof Sparkles
}> = [
  {
    route: 'character-mirror',
    title: 'Character Mirror',
    subtitle: '78 curated portraits across cinema, comics & epics',
    icon: Sparkles,
  },
  {
    route: 'other-perspective',
    title: 'The Other Perspective',
    subtitle: 'Triangulate self-view against outward impression',
    icon: Eye,
  },
  {
    route: 'simulator',
    title: 'Decision Simulator',
    subtitle: 'Explore everyday dilemmas & tendency trade-offs',
    icon: Compass,
  },
  {
    route: 'results',
    title: 'Results Dossier',
    subtitle: 'Personal synthesis, radar portrait & reflection room',
    icon: Layers,
  },
]

export function Navbar({ currentRoute }: NavbarProps) {
  const { answeredCount, totalQuestions, scoring, theme, toggleTheme } = useAssessment()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [discoverOpen, setDiscoverOpen] = useState(false)
  const discoverRef = useRef<HTMLDivElement>(null)

  const handleNav = (route: AppRoute) => {
    setMobileOpen(false)
    setDiscoverOpen(false)
    navigateTo(route)
  }

  useEffect(() => {
    if (!discoverOpen) return
    const handleOutside = (e: MouseEvent) => {
      if (discoverRef.current && !discoverRef.current.contains(e.target as Node)) {
        setDiscoverOpen(false)
      }
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDiscoverOpen(false)
    }
    document.addEventListener('mousedown', handleOutside)
    window.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      window.removeEventListener('keydown', handleKey)
    }
  }, [discoverOpen])

  const isDiscoverActive =
    currentRoute === 'character-mirror' ||
    currentRoute === 'other-perspective' ||
    currentRoute === 'simulator'

  const ctaLabel =
    answeredCount === totalQuestions
      ? 'View Your Dossier'
      : answeredCount > 0
        ? `Resume (${answeredCount}/${totalQuestions})`
        : 'Begin your journey'

  const ctaRoute: AppRoute =
    answeredCount === totalQuestions
      ? 'results'
      : answeredCount > 0
        ? 'assessment'
        : 'intro'

  return (
    <header className="editorial-glass no-print sticky top-0 z-40">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        {/* Wordmark */}
        <a
          href={buildHashHref('landing')}
          onClick={(e) => {
            e.preventDefault()
            handleNav('landing')
          }}
          className="group flex items-center gap-3 text-left"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-accent)] bg-[var(--accent-primary-soft)] transition duration-300 group-hover:scale-105">
            <span className="relative flex h-4 w-4 items-center justify-center">
              <span className="absolute h-4 w-4 rounded-full border border-[var(--accent-primary)] opacity-75" />
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--text-primary)]" />
            </span>
          </span>
          <span>
            <span className="font-display block text-base font-semibold tracking-[0.18em] text-[var(--text-primary)] uppercase">
              Inside You
            </span>
            <span className="hidden text-[10px] italic tracking-[0.06em] text-[var(--text-muted)] sm:block">
              The Art of Understanding Yourself
            </span>
          </span>
        </a>

        {/* Desktop Minimal Atelier Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1.5 md:flex">
          <div className="relative" ref={discoverRef}>
            <button
              type="button"
              onClick={() => setDiscoverOpen((prev) => !prev)}
              aria-expanded={discoverOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-xs font-medium tracking-wide transition ${
                isDiscoverActive || discoverOpen
                  ? 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
              }`}
            >
              Discover
              <ChevronDown
                className={`h-3.5 w-3.5 transition duration-200 ${discoverOpen ? 'rotate-180' : ''}`}
              />
            </button>

            <AnimatePresence>
              {discoverOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={QUICK_TRANSITION}
                  role="menu"
                  className="editorial-elevated absolute left-0 top-full z-50 mt-2.5 w-80 overflow-hidden rounded-2xl border border-[var(--border-accent)] p-2"
                >
                  <div className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                    Exploratory Studios
                  </div>
                  <div className="mt-1 space-y-1">
                    {DISCOVER_ITEMS.map((item) => {
                      const Icon = item.icon
                      const active = currentRoute === item.route
                      return (
                        <a
                          key={item.route}
                          role="menuitem"
                          href={buildHashHref(item.route)}
                          onClick={(e) => {
                            e.preventDefault()
                            handleNav(item.route)
                          }}
                          className={`flex items-start gap-3 rounded-xl px-3 py-2.5 transition ${
                            active
                              ? 'bg-[var(--accent-primary-soft)] text-[var(--text-primary)]'
                              : 'hover:bg-[var(--bg-subtle)]'
                          }`}
                        >
                          <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--accent-primary)]">
                            <Icon className="h-3.5 w-3.5" />
                          </div>
                          <div>
                            <div className="text-xs font-semibold text-[var(--text-primary)]">
                              {item.title}
                            </div>
                            <div className="text-[11px] leading-snug text-[var(--text-muted)]">
                              {item.subtitle}
                            </div>
                          </div>
                        </a>
                      )
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a
            href={buildHashHref(answeredCount > 0 && answeredCount < totalQuestions ? 'assessment' : 'intro')}
            onClick={(e) => {
              e.preventDefault()
              handleNav(
                answeredCount > 0 && answeredCount < totalQuestions ? 'assessment' : 'intro',
              )
            }}
            className={`rounded-full px-3.5 py-2 text-xs font-medium tracking-wide whitespace-nowrap transition ${
              currentRoute === 'intro' || currentRoute === 'assessment'
                ? 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
            }`}
          >
            The Assessment
          </a>

          <a
            href={buildHashHref('about')}
            onClick={(e) => {
              e.preventDefault()
              handleNav('about')
            }}
            className={`rounded-full px-3.5 py-2 text-xs font-medium tracking-wide whitespace-nowrap transition ${
              currentRoute === 'about'
                ? 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
            }`}
          >
            The Science
          </a>

          <a
            href={buildHashHref('privacy')}
            onClick={(e) => {
              e.preventDefault()
              handleNav('privacy')
            }}
            className={`rounded-full px-3.5 py-2 text-xs font-medium tracking-wide whitespace-nowrap transition ${
              currentRoute === 'privacy'
                ? 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
            }`}
          >
            About &amp; Privacy
          </a>

          {scoring.canGenerateReport && (
            <a
              href={buildHashHref('results')}
              onClick={(e) => {
                e.preventDefault()
                handleNav('results')
              }}
              className={`rounded-full px-3.5 py-2 text-xs font-semibold tracking-wide whitespace-nowrap transition ${
                currentRoute === 'results'
                  ? 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                  : 'text-[var(--accent-secondary)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              Your Report
            </a>
          )}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] transition hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => handleNav(ctaRoute)}
            className="btn-luxury-primary hidden rounded-full px-4 py-2 text-xs font-semibold tracking-wide sm:inline-flex"
          >
            {ctaLabel}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-primary)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Atelier Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={QUICK_TRANSITION}
            className="overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-4 md:hidden"
          >
            <div className="space-y-1">
              <div className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                Navigation
              </div>
              {[
                { label: 'Home Overview', route: 'landing' as AppRoute },
                {
                  label: 'The Assessment',
                  route: (answeredCount > 0 && answeredCount < totalQuestions
                    ? 'assessment'
                    : 'intro') as AppRoute,
                },
                { label: 'The Science & Dimensions', route: 'about' as AppRoute },
                { label: 'About & Local Privacy', route: 'privacy' as AppRoute },
                ...(scoring.canGenerateReport
                  ? [{ label: 'Your Personal Dossier', route: 'results' as AppRoute }]
                  : []),
              ].map((item) => {
                const active = currentRoute === item.route
                return (
                  <a
                    key={item.label}
                    href={buildHashHref(item.route)}
                    onClick={(e) => {
                      e.preventDefault()
                      handleNav(item.route)
                    }}
                    className={`flex items-center rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                      active
                        ? 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    {item.label}
                  </a>
                )
              })}

              <div className="px-3 pt-3 pb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                Discover Studios
              </div>
              {DISCOVER_ITEMS.map((item) => {
                const Icon = item.icon
                const active = currentRoute === item.route
                return (
                  <a
                    key={item.route}
                    href={buildHashHref(item.route)}
                    onClick={(e) => {
                      e.preventDefault()
                      handleNav(item.route)
                    }}
                    className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                      active
                        ? 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    <Icon className="h-4 w-4 text-[var(--accent-primary)]" />
                    <span>{item.title}</span>
                  </a>
                )
              })}

              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => handleNav(ctaRoute)}
                  className="btn-luxury-primary flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold"
                >
                  <Shield className="h-3.5 w-3.5" />
                  {ctaLabel}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
