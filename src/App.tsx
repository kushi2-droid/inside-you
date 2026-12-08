import { MotionConfig } from 'framer-motion'
import { lazy, Suspense, useEffect, useState } from 'react'
import { ErrorBoundary } from './components/ErrorBoundary.tsx'
import { Footer } from './components/Footer.tsx'
import { Navbar } from './components/Navbar.tsx'
import { AssessmentProvider } from './context/AssessmentContext.tsx'
import { LandingPage } from './pages/LandingPage.tsx'
import { parseHashRoute, type ParsedRoute } from './utils/router.ts'

const IntroPage = lazy(() =>
  import('./pages/IntroPage.tsx').then((mod) => ({ default: mod.IntroPage })),
)
const AssessmentPage = lazy(() =>
  import('./pages/AssessmentPage.tsx').then((mod) => ({ default: mod.AssessmentPage })),
)
const AnalyzingPage = lazy(() =>
  import('./pages/AnalyzingPage.tsx').then((mod) => ({ default: mod.AnalyzingPage })),
)
const ResultsPage = lazy(() =>
  import('./pages/ResultsPage.tsx').then((mod) => ({ default: mod.ResultsPage })),
)
const CharacterMirrorPage = lazy(() =>
  import('./pages/CharacterMirrorPage.tsx').then((mod) => ({
    default: mod.CharacterMirrorPage,
  })),
)
const OtherPerspectivePage = lazy(() =>
  import('./pages/OtherPerspectivePage.tsx').then((mod) => ({
    default: mod.OtherPerspectivePage,
  })),
)
const DecisionSimulatorPage = lazy(() =>
  import('./pages/DecisionSimulatorPage.tsx').then((mod) => ({
    default: mod.DecisionSimulatorPage,
  })),
)
const AboutPage = lazy(() =>
  import('./pages/AboutPage.tsx').then((mod) => ({ default: mod.AboutPage })),
)
const PrivacyPage = lazy(() =>
  import('./pages/PrivacyPage.tsx').then((mod) => ({ default: mod.PrivacyPage })),
)

function PageFallback() {
  return (
    <div className="ambient-backdrop flex min-h-[60vh] items-center justify-center px-4">
      <div className="editorial-surface rounded-2xl px-6 py-4 text-sm text-[var(--text-secondary)]">
        Loading view...
      </div>
    </div>
  )
}

function AppShell() {
  const [parsed, setParsed] = useState<ParsedRoute>(() => parseHashRoute())

  useEffect(() => {
    const handleHashChange = () => {
      setParsed(parseHashRoute())
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const renderPage = () => {
    switch (parsed.route) {
      case 'intro':
        return (
          <Suspense fallback={<PageFallback />}>
            <IntroPage />
          </Suspense>
        )
      case 'assessment':
        return (
          <Suspense fallback={<PageFallback />}>
            <AssessmentPage />
          </Suspense>
        )
      case 'analyzing':
        return (
          <Suspense fallback={<PageFallback />}>
            <AnalyzingPage />
          </Suspense>
        )
      case 'results':
        return (
          <Suspense fallback={<PageFallback />}>
            <ResultsPage query={parsed.query} />
          </Suspense>
        )
      case 'character-mirror':
        return (
          <Suspense fallback={<PageFallback />}>
            <CharacterMirrorPage />
          </Suspense>
        )
      case 'other-perspective':
        return (
          <Suspense fallback={<PageFallback />}>
            <OtherPerspectivePage />
          </Suspense>
        )
      case 'simulator':
        return (
          <Suspense fallback={<PageFallback />}>
            <DecisionSimulatorPage />
          </Suspense>
        )
      case 'about':
        return (
          <Suspense fallback={<PageFallback />}>
            <AboutPage />
          </Suspense>
        )
      case 'privacy':
        return (
          <Suspense fallback={<PageFallback />}>
            <PrivacyPage />
          </Suspense>
        )
      case 'landing':
      default:
        return <LandingPage />
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <Navbar currentRoute={parsed.route} />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
    </div>
  )
}

export function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <AssessmentProvider>
          <AppShell />
        </AssessmentProvider>
      </MotionConfig>
    </ErrorBoundary>
  )
}

export default App
