import { useEffect, useRef, useState } from 'react'
import { clock } from '../lib/catalog'
import { useLang } from '../lib/i18n'
import { livePosition, useListening } from '../lib/listening'
import { ArrowUpRightIcon, CloseIcon } from './Icons'
import { Equalizer } from './ui'

const SPOTIFY_LOGO = `${import.meta.env.BASE_URL}brand/spotify-full-logo-white.svg`

function useAgo() {
  const { lang } = useLang()
  const rtf = new Intl.RelativeTimeFormat(lang, { numeric: 'auto' })
  return (iso: string) => {
    const minutes = Math.round((Date.parse(iso) - Date.now()) / 60_000)
    if (Math.abs(minutes) < 60) return rtf.format(minutes, 'minute')
    const hours = Math.round(minutes / 60)
    if (Math.abs(hours) < 24) return rtf.format(hours, 'hour')
    return rtf.format(Math.round(hours / 24), 'day')
  }
}

// Ticks every second while `running`, so the live progress bar moves between two refreshes.
function useClock(running: boolean) {
  const [at, setAt] = useState(Date.now)
  useEffect(() => {
    if (!running) return
    const timer = setInterval(() => setAt(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [running])
  return at
}

// Right-hand panel on desktop, full screen on phones: Noah's live Spotify activity, without playback:
// every title links to Spotify. (Spotify's embedded player can't be hidden; Noah preferred no player to a second one.)
// Spotify's design guidelines: logo for attribution, artwork never cropped or covered,
// 8px / 4px corners, every title links back to Spotify, the progress bar is for information only.
export default function ListeningPanel() {
  const { t } = useLang()
  const l = t.ui.listening
  const listening = useListening()
  const ago = useAgo()
  const { data, status, refresh } = listening
  const now = data?.now ?? null
  const at = useClock(Boolean(listening.open && now?.playing))
  const position = now && data ? livePosition(now, data.fetchedAt, at) : 0
  const refreshedFor = useRef('')

  // When the track should be over, ask for the next one instead of waiting for the next poll.
  useEffect(() => {
    if (!now?.playing || position < now.durationMs || refreshedFor.current === now.id) return
    refreshedFor.current = now.id
    const timer = setTimeout(refresh, 2000)
    return () => clearTimeout(timer)
  }, [position, now, refresh])

  // Escape closes the panel, wherever the focus is.
  const { open, setOpen } = listening
  useEffect(() => {
    if (!open) return
    const close = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', close)
    return () => document.removeEventListener('keydown', close)
  }, [open, setOpen])

  if (!listening.enabled) return null

  // The panel stays mounted so that it slides in and out:
  // - wide screens (xl): docked beside the page, which makes room for it;
  // - laptops (lg): slides in from the right over the page, which would be too narrow beside it;
  // - phones and tablets: full screen, slides up from the bottom.
  return (
    <div
      className={`shrink-0 transition-[width,margin] duration-300 ease-out motion-reduce:transition-none lg:-ml-2 xl:overflow-hidden ${
        open ? 'xl:ml-0 xl:w-[22rem]' : 'xl:w-0'
      }`}
    >
      <aside
        id="listening-panel"
        aria-label={l.title}
        inert={!open}
        className={`fixed inset-0 z-50 flex flex-col overflow-y-auto bg-pane transition-[translate,opacity,visibility] duration-300 ease-out motion-reduce:transition-none lg:inset-auto lg:bottom-[88px] lg:right-2 lg:top-2 lg:z-40 lg:w-[22rem] lg:rounded-lg lg:shadow-[-16px_0_48px_rgba(0,0,0,0.6)] xl:static xl:h-full xl:shadow-none ${
          open
            ? 'visible translate-x-0 translate-y-0 opacity-100'
            : 'invisible translate-y-full opacity-0 lg:translate-x-[calc(100%+1rem)] lg:translate-y-0 xl:translate-x-6'
        }`}
      >
        <header className="sticky top-0 z-10 flex items-center justify-between bg-pane px-5 py-4">
          <h2 className="text-lg font-extrabold">{l.title}</h2>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={l.close}
            title={l.close}
            className="inline-flex size-8 items-center justify-center rounded-full text-muted transition-colors hover:bg-raised hover:text-fg"
          >
            <CloseIcon className="size-5" />
          </button>
        </header>

        <div className="flex-1 px-5 pb-6">
          {status === 'loading' && !data && <p className="text-sm text-muted">{l.loading}</p>}
          {status === 'error' && <p className="text-sm text-muted">{l.error}</p>}

          {now && (
            <section>
              <p className="flex items-center gap-2 text-sm font-semibold text-muted">
                {now.playing && <Equalizer />}
                {now.playing ? l.now : l.paused}
              </p>
              {now.cover && <img src={now.cover} alt="" className="mt-3 h-auto w-full rounded-lg" />}
              <a
                href={now.url}
                target="_blank"
                rel="noopener noreferrer"
                title={now.title}
                className="mt-3 block text-lg font-bold leading-snug hover:underline"
              >
                {now.title}
              </a>
              <p className="mt-0.5 text-sm text-muted">{now.artists}</p>
              <p className="text-sm text-subtle">{now.album}</p>

              {now.durationMs > 0 && (
                // Information only: Noah's position in the track, moving live. Not a seek bar.
                <div className="mt-3 flex items-center gap-2 text-[11px] tabular-nums text-muted">
                  <span className="w-9 shrink-0">{clock(position / 1000)}</span>
                  <span className="h-1 flex-1 overflow-hidden rounded-full bg-fg/20">
                    <span
                      className="block h-full rounded-full bg-fg transition-[width] duration-1000 ease-linear"
                      style={{ width: `${Math.min(100, (position / now.durationMs) * 100)}%` }}
                    />
                  </span>
                  <span className="w-9 shrink-0 text-right">{clock(now.durationMs / 1000)}</span>
                </div>
              )}
            </section>
          )}

          {data && data.recent.length > 0 && (
            <section className="mt-7">
              <h3 className="text-sm font-semibold text-muted">{l.recent}</h3>
              <ul className="mt-2">
                {data.recent.map((track) => (
                  <li key={track.id} className="flex items-center gap-3 rounded-md p-2 hover:bg-row">
                    {track.cover ? (
                      <img src={track.cover} alt="" loading="lazy" className="size-11 shrink-0 rounded" />
                    ) : (
                      <span className="size-11 shrink-0 rounded bg-raised" />
                    )}
                    <span className="min-w-0 flex-1">
                      <a
                        href={track.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`${track.title} (${track.album})`}
                        className="block truncate text-sm font-semibold hover:underline"
                      >
                        {track.title}
                      </a>
                      <span className="block truncate text-xs text-muted" title={track.artists}>
                        {track.artists}
                      </span>
                      <span className="block text-[11px] text-subtle">{ago(track.playedAt)}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href="https://open.spotify.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-muted hover:text-fg hover:underline"
              >
                {l.openApp}
                <ArrowUpRightIcon className="size-3.5" />
              </a>
            </section>
          )}

          {/* Spotify's own upsell would cover the player; it lives down here instead, with the attribution
            logo required by Spotify's terms (full logo, unaltered, at its minimum size). */}
          <div className="mt-8 rounded-lg bg-raised p-4">
            <a href="https://open.spotify.com/" target="_blank" rel="noopener noreferrer" className="inline-block py-1">
              <img src={SPOTIFY_LOGO} alt="Spotify" width={70} height={19} className="h-[19px] w-[70px]" />
            </a>
            <p className="mt-3 text-sm font-semibold leading-snug">{l.upsell}</p>
            <a
              href="https://www.spotify.com/download/"
              target="_blank"
              rel="noopener noreferrer"
              className="pill mt-3 bg-fg text-black"
            >
              {l.getSpotify}
            </a>
          </div>
          <p className="mt-4 text-xs leading-5 text-subtle">{l.note}</p>
        </div>
      </aside>
    </div>
  )
}
