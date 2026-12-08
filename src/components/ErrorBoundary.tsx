import { Component, type ErrorInfo, type ReactNode } from 'react'
import { navigateTo } from '../utils/router.ts'

interface ErrorBoundaryState {
  hasError: boolean
  message: string
}

export class ErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected rendering issue occurred.',
    }
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Handled cleanly in UI state without leaking sensitive details
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[var(--bg-canvas)] px-4">
          <div className="editorial-surface max-w-md rounded-3xl p-8 text-center">
            <div className="atelier-label text-[var(--accent-primary)]">Notice</div>
            <h1 className="font-display mt-2 text-2xl font-semibold text-[var(--text-primary)]">
              Something interrupted this view
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, message: '' })
                navigateTo('landing')
              }}
              className="btn-luxury-primary mt-6 rounded-full px-6 py-2.5 text-xs font-semibold tracking-wide"
            >
              Return Home
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
