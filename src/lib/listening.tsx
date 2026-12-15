import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'

// What Noah is listening to, read from the Worker in now-playing/. Hidden when the address is not set.
const ENDPOINT = import.meta.env.VITE_NOW_PLAYING_URL ?? ''
// The Worker itself reads Spotify at most every 30 s; polling faster while the panel is open
// only makes a new track show up sooner after that.
const REFRESH_OPEN_MS = 20_000
const REFRESH_CLOSED_MS = 60_000

export type SpotifyTrack = {
  id: string
  title: string
  artists: string
  album: string
  cover: string | null
  url: string
}
export type NowPlaying = SpotifyTrack & { playing: boolean; progressMs: number; durationMs: number }
export type Listening = {
  now: NowPlaying | null
  recent: (SpotifyTrack & { playedAt: string })[]
  fetchedAt: string
}

// Where Noah is in the track right now: the position Spotify reported, plus the time since, while playing.
export function livePosition(now: NowPlaying, fetchedAt: string, at = Date.now()) {
  const since = now.playing ? Math.max(0, at - Date.parse(fetchedAt)) : 0
  return Math.min(now.durationMs, now.progressMs + since)
}

type ListeningValue = {
  enabled: boolean
  open: boolean
  setOpen: (open: boolean) => void
  status: 'idle' | 'loading' | 'ready' | 'error'
  data: Listening | null
  live: boolean
  refresh: () => void
}

const ListeningContext = createContext<ListeningValue | null>(null)

export function ListeningProvider({ children }: { children: ReactNode }) {
  const enabled = Boolean(ENDPOINT)
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState<ListeningValue['status']>('idle')
  const [data, setData] = useState<Listening | null>(null)

  const refresh = useCallback(async () => {
    if (!enabled) return
    setStatus((s) => (s === 'ready' ? s : 'loading'))
    try {
      const res = await fetch(ENDPOINT)
      if (!res.ok) throw new Error(String(res.status))
      setData((await res.json()) as Listening)
      setStatus('ready')
    } catch {
      setStatus('error')
    }
  }, [enabled])

  // On load (for the live equaliser on the button), then regularly while the tab is visible.
  useEffect(() => {
    if (!enabled) return
    refresh()
    const timer = setInterval(
      () => document.visibilityState === 'visible' && refresh(),
      open ? REFRESH_OPEN_MS : REFRESH_CLOSED_MS,
    )
    return () => clearInterval(timer)
  }, [enabled, open, refresh])

  const value: ListeningValue = { enabled, open, setOpen, status, data, live: Boolean(data?.now?.playing), refresh }
  return <ListeningContext.Provider value={value}>{children}</ListeningContext.Provider>
}

export function useListening() {
  const ctx = useContext(ListeningContext)
  if (!ctx) throw new Error('useListening must be used inside <ListeningProvider>')
  return ctx
}
