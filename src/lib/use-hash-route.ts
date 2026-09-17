import { useCallback, useEffect, useState } from 'react'
import { isRouteId } from './nav'
import type { RouteId } from './nav'

function readHash(fallback: RouteId): RouteId {
  const value = window.location.hash.replace(/^#\/?/, '')
  return isRouteId(value) ? value : fallback
}

/**
 * Minimal hash router so deep links work without pulling in a routing
 * dependency for this example app.
 */
export function useHashRoute(fallback: RouteId = 'dashboard') {
  const [route, setRoute] = useState<RouteId>(() => readHash(fallback))

  useEffect(() => {
    const onHashChange = () => setRoute(readHash(fallback))
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [fallback])

  const navigate = useCallback((next: RouteId) => {
    window.location.hash = `/${next}`
    setRoute(next)
  }, [])

  return { route, navigate }
}
