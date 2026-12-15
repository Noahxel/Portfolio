import { useEffect, useState } from 'react'

export type Route =
  | { name: 'home' }
  | { name: 'album'; id: string }
  | { name: 'single'; id: string }
  | { name: 'playlist'; id: string }
  | { name: 'search'; q: string }
  | { name: 'library' }
  | { name: 'contact' }

// Hash routes so the site keeps working on GitHub Pages without a server rewrite.
export function parse(hash: string): Route {
  const [path, query = ''] = hash.replace(/^#\/?/, '').split('?')
  const [view, id] = path.split('/')
  switch (view) {
    case 'album':
    case 'single':
    case 'playlist':
      return id ? { name: view, id: decodeURIComponent(id) } : { name: 'home' }
    case 'search':
      return { name: 'search', q: new URLSearchParams(query).get('q') ?? '' }
    case 'library':
      return { name: 'library' }
    case 'contact':
      return { name: 'contact' }
    default:
      return { name: 'home' }
  }
}

export const to = {
  home: '#/',
  album: (id: string) => `#/album/${id}`,
  single: (id: string) => `#/single/${id}`,
  playlist: (id: string) => `#/playlist/${id}`,
  search: (q = '') => (q ? `#/search?q=${encodeURIComponent(q)}` : '#/search'),
  library: '#/library',
  contact: '#/contact',
}

// Pages visited inside the site, so "back" knows whether it stays on the portfolio.
const trail: string[] = [window.location.hash || '#/']

export function useRoute() {
  const [route, setRoute] = useState(() => parse(window.location.hash))
  useEffect(() => {
    const onChange = () => {
      const hash = window.location.hash || '#/'
      if (trail.at(-2) === hash) trail.pop()
      else trail.push(hash)
      setRoute(parse(hash))
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

// Back inside the site when possible, otherwise to the home page.
export function goBack() {
  if (trail.length > 1) window.history.back()
  else window.location.hash = to.home
}

export const routeKey = (route: Route) => ('id' in route ? `${route.name}/${route.id}` : route.name)
