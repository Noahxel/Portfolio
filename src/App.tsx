import { useEffect, useRef, useState } from 'react'
import ListeningPanel from './components/ListeningPanel'
import { MobileDock, PlayerBar } from './components/PlayerBar'
import Sidebar from './components/Sidebar'
import SiteFooter from './components/SiteFooter'
import TopBar from './components/TopBar'
import AlbumView from './components/views/AlbumView'
import ContactView from './components/views/ContactView'
import Home from './components/views/Home'
import LibraryView from './components/views/LibraryView'
import PlaylistView from './components/views/PlaylistView'
import SearchView from './components/views/SearchView'
import SingleView from './components/views/SingleView'
import { useLang } from './lib/i18n'
import { ListeningProvider } from './lib/listening'
import { PlayerProvider } from './lib/player'
import { routeKey, useRoute, type Route } from './lib/router'
import { ViewProvider } from './lib/view'

export default function App() {
  return (
    <ViewProvider>
      <PlayerProvider>
        <ListeningProvider>
          <Shell />
        </ListeningProvider>
      </PlayerProvider>
    </ViewProvider>
  )
}

function Shell() {
  const { t } = useLang()
  const route = useRoute()
  const key = routeKey(route)
  const main = useRef<HTMLElement>(null)
  const [scrolled, setScrolled] = useState(false)

  // Each page opens at the top, like switching views in a desktop app.
  useEffect(() => {
    main.current?.scrollTo(0, 0)
    setScrolled(false)
  }, [key])

  return (
    <div className="flex h-dvh flex-col bg-void lg:gap-2 lg:p-2">
      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault()
          main.current?.focus()
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-black"
      >
        {t.ui.skip}
      </a>
      <div className="flex min-h-0 flex-1 lg:gap-2">
        <Sidebar route={route} />
        <main
          id="main"
          ref={main}
          tabIndex={-1}
          onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 220)}
          className="@container relative min-w-0 flex-1 overflow-y-auto bg-pane outline-none lg:rounded-lg"
        >
          <TopBar scrolled={scrolled} route={route} />
          <View key={key} route={route} />
          <SiteFooter />
        </main>
        <ListeningPanel />
      </div>
      <PlayerBar />
      <MobileDock route={route} />
    </div>
  )
}

function View({ route }: { route: Route }) {
  switch (route.name) {
    case 'album':
      return <AlbumView id={route.id} />
    case 'single':
      return <SingleView id={route.id} />
    case 'playlist':
      return <PlaylistView id={route.id} />
    case 'search':
      return <SearchView initial={route.q} />
    case 'library':
      return <LibraryView route={route} />
    case 'contact':
      return <ContactView />
    default:
      return <Home />
  }
}
