export type AppRoute =
  | 'landing'
  | 'intro'
  | 'assessment'
  | 'analyzing'
  | 'results'
  | 'character-mirror'
  | 'other-perspective'
  | 'simulator'
  | 'about'
  | 'privacy'

export interface ParsedRoute {
  route: AppRoute
  query: URLSearchParams
}

const VALID_ROUTES: Record<string, AppRoute> = {
  '': 'landing',
  '/': 'landing',
  '/intro': 'intro',
  '/assessment': 'assessment',
  '/analyzing': 'analyzing',
  '/results': 'results',
  '/character-mirror': 'character-mirror',
  '/other-perspective': 'other-perspective',
  '/simulator': 'simulator',
  '/about': 'about',
  '/privacy': 'privacy',
}

export function parseHashRoute(hash: string = window.location.hash): ParsedRoute {
  const cleaned = hash.startsWith('#') ? hash.slice(1) : hash
  const [rawPath, rawQuery = ''] = cleaned.split('?')
  const normalizedPath = rawPath.length > 1 && rawPath.endsWith('/') ? rawPath.slice(0, -1) : rawPath
  const route = VALID_ROUTES[normalizedPath] ?? 'landing'
  const query = new URLSearchParams(rawQuery)
  return { route, query }
}

export function buildHashHref(route: AppRoute, query?: Record<string, string>): string {
  const path = route === 'landing' ? '/' : `/${route}`
  if (!query) return `#${path}`
  const params = new URLSearchParams(query)
  const qs = params.toString()
  return qs ? `#${path}?${qs}` : `#${path}`
}

export function navigateTo(route: AppRoute, query?: Record<string, string>): void {
  const target = buildHashHref(route, query)
  if (window.location.hash === target) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  window.location.hash = target
  window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
}
