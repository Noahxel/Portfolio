import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { durationOf, queue, type Playable } from './catalog'
import { useLang } from './i18n'

type PlayerValue = {
  current: Playable
  playing: boolean
  elapsed: number
  duration: number
  shuffle: boolean
  repeat: boolean
  play: (item: Playable) => void
  toggle: () => void
  next: () => void
  previous: () => void
  seek: (seconds: number) => void
  setShuffle: (on: boolean) => void
  setRepeat: (on: boolean) => void
  isCurrent: (item: Playable) => boolean
}

const PlayerContext = createContext<PlayerValue | null>(null)
const TICK = 0.25

// No audio: "playing" runs a clock that moves the progress bar, the equaliser and the lyrics.
export function PlayerProvider({ children }: { children: ReactNode }) {
  const { t } = useLang()
  const [current, setCurrent] = useState<Playable>({ kind: 'album', id: 'etna-lead' })
  const [playing, setPlaying] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [shuffle, setShuffle] = useState(false)
  const [repeat, setRepeat] = useState(false)

  const list = queue(t)
  const duration = durationOf(current, t)
  const index = Math.max(
    0,
    list.findIndex((item) => item.kind === current.kind && item.id === current.id),
  )
  const isCurrent = (item: Playable) => item.kind === current.kind && item.id === current.id

  const load = (item: Playable) => {
    setCurrent(item)
    setElapsed(0)
    setPlaying(true)
  }

  const next = useCallback(() => {
    if (shuffle) {
      const others = list.filter((_, i) => i !== index)
      load(others[Math.floor(Math.random() * others.length)])
    } else load(list[(index + 1) % list.length])
  }, [shuffle, list, index])

  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => setElapsed((e) => e + TICK), TICK * 1000)
    return () => clearInterval(timer)
  }, [playing])

  // End of the track: start it again on repeat, otherwise move on.
  useEffect(() => {
    if (elapsed < duration) return
    if (repeat) setElapsed(0)
    else next()
  }, [elapsed, duration, repeat, next])

  const value: PlayerValue = {
    current,
    playing,
    elapsed: Math.min(elapsed, duration),
    duration,
    shuffle,
    repeat,
    isCurrent,
    setShuffle,
    setRepeat,
    play: (item) => {
      if (isCurrent(item)) setPlaying((p) => !p)
      else load(item)
    },
    toggle: () => setPlaying((p) => !p),
    next,
    // Like a real player: past the first seconds, "previous" restarts the track.
    previous: () => {
      if (elapsed > 3) setElapsed(0)
      else load(list[(index - 1 + list.length) % list.length])
    },
    seek: (seconds) => setElapsed(Math.max(0, Math.min(seconds, duration - TICK))),
  }

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>
}

export function usePlayer() {
  const ctx = useContext(PlayerContext)
  if (!ctx) throw new Error('usePlayer must be used inside <PlayerProvider>')
  return ctx
}
