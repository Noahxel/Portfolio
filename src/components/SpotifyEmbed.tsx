import { useEffect, useRef, useState } from 'react'

// Spotify's official embed, driven through its iFrame API:
// - audio only: preferVideo is false and the 80px player has no room for a video;
// - it can start at a given second, so a visitor joins Noah where he is in the track;
// - the portfolio's own player pauses when Spotify starts playing.
type Controller = {
  loadEntity?: (uriOrUrl: string, preferVideo?: boolean, startAt?: number) => void
  loadUri: (uri: string, preferVideo?: boolean, startAt?: number) => void
  play: () => void
  pause: () => void
  destroy: () => void
  addListener: (
    event: 'ready' | 'playback_update',
    cb: (e: { data?: { isPaused?: boolean; duration?: number; position?: number } }) => void,
  ) => void
}
type IframeApi = {
  createController: (
    el: HTMLElement,
    options: { uri: string; width: string; height: number },
    cb: (c: Controller) => void,
  ) => void
}

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: IframeApi) => void
  }
}

const HEIGHT = 80
// Signed-out visitors get a 30-second preview, and around its 20th second Spotify replaces the player
// with a "Get Spotify" banner. The preview is stopped just before, and the player closed.
const PREVIEW_MAX_MS = 31_000
const PREVIEW_STOP_MS = 18_500
let apiPromise: Promise<IframeApi> | null = null

// The script is loaded only once a visitor asks to play something.
function loadApi() {
  apiPromise ??= new Promise<IframeApi>((resolve, reject) => {
    window.onSpotifyIframeApiReady = resolve
    const script = document.createElement('script')
    script.src = 'https://open.spotify.com/embed/iframe-api/v1'
    script.async = true
    script.onerror = () => {
      apiPromise = null
      reject(new Error('Spotify iFrame API unavailable'))
    }
    document.body.appendChild(script)
  })
  return apiPromise
}

function start(c: Controller, trackId: string, startAt: number) {
  const uri = `spotify:track:${trackId}`
  if (c.loadEntity) c.loadEntity(uri, false, startAt)
  else c.loadUri(uri, false, startAt)
  c.play()
}

type Props = {
  trackId: string
  // Second to start from; `request` changes whenever the visitor asks again, even for the same track.
  startAt: number
  request: number
  // Full length of the track, when known: tells a 30-second preview apart from the real track.
  durationMs?: number
  onPlay: () => void
  onPreviewEnd: () => void
  title: string
}

export default function SpotifyEmbed({ trackId, startAt, request, durationMs, onPlay, onPreviewEnd, title }: Props) {
  const host = useRef<HTMLDivElement>(null)
  const controller = useRef<Controller | null>(null)
  const playRef = useRef(onPlay)
  const previewEndRef = useRef(onPreviewEnd)
  // What is loaded right now, read by the event listeners.
  const current = useRef({ trackId, startAt, durationMs, requestedAt: Date.now(), synced: false, stopped: false })
  const [fallback, setFallback] = useState(false)
  playRef.current = onPlay
  previewEndRef.current = onPreviewEnd

  useEffect(() => {
    current.current = { trackId, startAt, durationMs, requestedAt: Date.now(), synced: false, stopped: false }
    // Always start at 0 first: asking a 30-second preview to start elsewhere makes Spotify show an upsell.
    if (controller.current) {
      start(controller.current, trackId, 0)
      return
    }
    let cancelled = false
    loadApi()
      .then((api) => {
        if (cancelled || !host.current) return
        const el = document.createElement('div')
        host.current.appendChild(el)
        api.createController(el, { uri: `spotify:track:${trackId}`, width: '100%', height: HEIGHT }, (c) => {
          controller.current = c
          let first = true
          c.addListener('ready', () => {
            if (!first) return
            first = false
            start(c, current.current.trackId, 0)
          })
          c.addListener('playback_update', (e) => {
            if (!e.data) return
            if (e.data.isPaused === false) playRef.current()
            // A visitor signed in to Spotify gets the full track: only then jump to where Noah is,
            // adding the seconds spent loading. Signed-out visitors keep the normal 30-second preview.
            const now = current.current
            const fullTrack = e.data.duration && now.durationMs && e.data.duration >= now.durationMs - 5000
            const preview = e.data.duration !== undefined && e.data.duration <= PREVIEW_MAX_MS && !fullTrack
            if (preview && (e.data.position ?? 0) >= PREVIEW_STOP_MS && !now.stopped) {
              now.stopped = true
              c.pause()
              previewEndRef.current()
              return
            }
            if (fullTrack && now.startAt > 0 && !now.synced) {
              now.synced = true
              start(c, now.trackId, Math.floor(now.startAt + (Date.now() - now.requestedAt) / 1000))
            }
          })
        })
      })
      .catch(() => setFallback(true))
    return () => {
      cancelled = true
    }
    // startAt is read only when a new request comes in.
  }, [trackId, request])

  useEffect(() => () => controller.current?.destroy(), [])

  if (fallback) {
    return (
      <iframe
        title={title}
        src={`https://open.spotify.com/embed/track/${trackId}`}
        width="100%"
        height={HEIGHT}
        loading="lazy"
        allow="autoplay; clipboard-write; encrypted-media"
        className="rounded-xl"
      />
    )
  }
  return <div ref={host} className="min-h-[80px] overflow-hidden rounded-xl bg-raised" />
}
