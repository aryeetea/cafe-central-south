import { useEffect, useState } from 'react'

const ROUTES = ['', 'menu', 'gallery', 'reviews', 'visit']

// Only hashes shaped like "#/slug" are treated as page routes. A plain
// in-page anchor like "#full-menu" (no leading slash) is left alone so it
// can still do a normal same-page scroll without triggering navigation.
function parseRoute() {
  const hash = window.location.hash
  if (!hash.startsWith('#/')) return null
  const slug = hash.slice(2)
  return ROUTES.includes(slug) ? slug : ''
}

export default function useHashRoute() {
  const [route, setRoute] = useState(() => parseRoute() ?? '')

  useEffect(() => {
    const onHashChange = () => {
      const next = parseRoute()
      if (next !== null) setRoute(next)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [route])

  return route
}
