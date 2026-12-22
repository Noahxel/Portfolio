import { useRef, type ReactNode } from 'react'
import { colourOf } from '../art'
import { clock, info } from '../lib/catalog'
import { useLang } from '../lib/i18n'
import { useListening } from '../lib/listening'
import { usePlayer } from '../lib/player'
import { to, type Route } from '../lib/router'
import Cover from './Cover'
import { Equalizer } from './ui'
import {
  HomeIcon,
  LibraryIcon,
  HeadphonesIcon,
  MailIcon,
  NextIcon,
  PauseIcon,
  PlayIcon,
  PreviousIcon,
  RepeatIcon,
  SearchIcon,
  ShuffleIcon,
} from './Icons'

function useNowPlaying() {
  const { t } = useLang()
  const player = usePlayer()
  return { player, now: info(t, player.current) }
}

// Desktop "now playing" bar.
export function PlayerBar() {
  const { t } = useLang()
  const { player, now } = useNowPlaying()
  if (!now) return null

  return (
    <div
      role="region"
      aria-label={t.ui.playing}
      className="hidden h-[72px] shrink-0 grid-cols-[minmax(0,1fr)_minmax(0,40%)_minmax(0,1fr)] items-center gap-4 px-2 lg:grid"
    >
      <div className="flex min-w-0 items-center gap-3">
        <a href={now.href} className="block size-14 shrink-0 overflow-hidden rounded">
          <Cover id={now.id} title={now.coverTitle} top={now.coverTop} image={now.image} />
        </a>
        <div className="min-w-0">
          <a href={now.href} className="block truncate text-sm font-semibold hover:underline">
            {now.title}
          </a>
          <p className="truncate text-xs text-muted">{now.subtitle}</p>
        </div>
      </div>

      <div className="flex flex-col items-center gap-1">
        <div className="flex items-center gap-2">
          <Toggle on={player.shuffle} onChange={player.setShuffle} label={t.ui.shuffle}>
            <ShuffleIcon className="size-4" />
          </Toggle>
          <button type="button" onClick={player.previous} aria-label={t.ui.previous} className="icon-btn size-8">
            <PreviousIcon className="size-4" />
          </button>
          <button
            type="button"
            onClick={player.toggle}
            aria-label={player.playing ? t.ui.pause : t.ui.play}
            className="inline-flex size-8 items-center justify-center rounded-full bg-fg text-black transition-transform hover:scale-105"
          >
            {player.playing ? <PauseIcon className="size-4" /> : <PlayIcon className="size-4" />}
          </button>
          <button type="button" onClick={player.next} aria-label={t.ui.next} className="icon-btn size-8">
            <NextIcon className="size-4" />
          </button>
          <Toggle on={player.repeat} onChange={player.setRepeat} label={t.ui.repeat}>
            <RepeatIcon className="size-4" />
          </Toggle>
        </div>
        <div className="flex w-full items-center gap-2 text-[11px] tabular-nums text-muted">
          <span className="w-10 shrink-0 text-right">{clock(player.elapsed)}</span>
          <Seek />
          <span className="w-10 shrink-0">{clock(player.duration)}</span>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 pr-2">
        <ListeningButton />
        <a href={to.contact} className="pill h-9 whitespace-nowrap border border-subtle text-fg hover:border-fg">
          <MailIcon className="size-4" />
          {t.ui.contactCta}
        </a>
      </div>
    </div>
  )
}

// On/off control; lit in the accent colour with a dot underneath when on.
function Toggle({
  on,
  onChange,
  label,
  children,
}: {
  on: boolean
  onChange: (on: boolean) => void
  label: string
  children: ReactNode
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={label}
      title={label}
      onClick={() => onChange(!on)}
      className={`relative inline-flex size-8 items-center justify-center rounded-full transition-colors ${
        on ? 'text-accent hover:text-accent-hi' : 'text-muted hover:text-fg'
      }`}
    >
      {children}
      {on && <span aria-hidden="true" className="absolute bottom-0.5 size-1 rounded-full bg-accent" />}
    </button>
  )
}

// Clickable, draggable and keyboard-driven progress bar.
function Seek({ thin = false }: { thin?: boolean }) {
  const { t } = useLang()
  const player = usePlayer()
  const ref = useRef<HTMLDivElement>(null)
  const pct = player.duration ? Math.min(100, (player.elapsed / player.duration) * 100) : 0

  const seekAt = (clientX: number) => {
    const box = ref.current?.getBoundingClientRect()
    if (box) player.seek(((clientX - box.left) / box.width) * player.duration)
  }

  if (thin) {
    return (
      <span className="block h-[2px] w-full overflow-hidden rounded-full bg-fg/25">
        <span
          className="block h-full rounded-full bg-fg transition-[width] duration-300 ease-linear"
          style={{ width: `${pct}%` }}
        />
      </span>
    )
  }

  return (
    <div
      ref={ref}
      role="slider"
      tabIndex={0}
      aria-label={t.ui.seek}
      aria-valuemin={0}
      aria-valuemax={Math.round(player.duration)}
      aria-valuenow={Math.round(player.elapsed)}
      aria-valuetext={`${clock(player.elapsed)} / ${clock(player.duration)}`}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId)
        seekAt(e.clientX)
      }}
      onPointerMove={(e) => e.buttons === 1 && seekAt(e.clientX)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') player.seek(player.elapsed + 5)
        if (e.key === 'ArrowLeft') player.seek(player.elapsed - 5)
      }}
      className="group/seek relative flex h-4 flex-1 cursor-pointer touch-none items-center"
    >
      <span className="block h-1 w-full overflow-hidden rounded-full bg-fg/25">
        <span
          className="block h-full rounded-full bg-fg transition-[width] duration-300 ease-linear group-hover/seek:bg-accent"
          style={{ width: `${pct}%` }}
        />
      </span>
      <span
        aria-hidden="true"
        className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fg opacity-0 shadow group-hover/seek:opacity-100 group-focus-visible/seek:opacity-100"
        style={{ left: `${pct}%` }}
      />
    </div>
  )
}

// Mobile: mini player above the tab bar.
export function MobileDock({ route }: { route: Route }) {
  const { t } = useLang()
  const { player, now } = useNowPlaying()
  const tabs = [
    { href: to.home, label: t.ui.home, icon: HomeIcon, active: route.name === 'home' },
    { href: to.search(), label: t.ui.search, icon: SearchIcon, active: route.name === 'search' },
    { href: to.library, label: t.ui.library, icon: LibraryIcon, active: route.name === 'library' },
  ]

  return (
    <div className="shrink-0 bg-gradient-to-b from-transparent to-black lg:hidden">
      {now && (
        <div
          className="relative mx-2 flex items-center gap-3 overflow-hidden rounded-md p-2"
          style={{ background: `color-mix(in oklab, ${colourOf(now.id)} 55%, #000)` }}
        >
          <a href={now.href} className="block size-10 shrink-0 overflow-hidden rounded">
            <Cover id={now.id} title={now.coverTitle} image={now.image} />
          </a>
          <a href={now.href} className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold">{now.title}</span>
            <span className="block truncate text-xs text-fg/70">
              {clock(player.elapsed)} / {clock(player.duration)} • {now.subtitle}
            </span>
          </a>
          <button
            type="button"
            onClick={player.toggle}
            aria-label={player.playing ? t.ui.pause : t.ui.play}
            className="inline-flex size-10 items-center justify-center"
          >
            {player.playing ? <PauseIcon className="size-6" /> : <PlayIcon className="size-6" />}
          </button>
          <span className="absolute inset-x-2 bottom-0 flex">
            <Seek thin />
          </span>
        </div>
      )}
      <nav
        aria-label={t.ui.menu}
        className="grid grid-cols-3 bg-black/90 pb-[max(env(safe-area-inset-bottom),0.5rem)] pt-2"
      >
        {tabs.map(({ href, label, icon: Icon, active }) => (
          <a
            key={href}
            href={href}
            aria-current={active ? 'page' : undefined}
            className={`flex flex-col items-center gap-1 text-[11px] font-semibold ${active ? 'text-fg' : 'text-muted'}`}
          >
            <Icon className="size-6" />
            {label}
          </a>
        ))}
      </nav>
    </div>
  )
}

// Opens the "What I'm listening to" panel. A bouncing equaliser shows when Noah is playing music right now.
// Compact: a round button over the page header (phones and tablets). In the player bar, the label shows
// only where there is room for it (xl), so the bar never wraps.
export function ListeningButton({ compact = false }: { compact?: boolean }) {
  const { t } = useLang()
  const listening = useListening()
  if (!listening.enabled) return null
  const label = t.ui.listening.button
  const idle = compact ? 'bg-black/60 text-fg hover:bg-black/90' : 'bg-white/[0.08] text-fg hover:bg-white/[0.16]'
  return (
    <button
      type="button"
      onClick={() => listening.setOpen(!listening.open)}
      aria-expanded={listening.open}
      aria-controls="listening-panel"
      aria-label={label}
      title={label}
      className={`inline-flex items-center justify-center gap-2 rounded-full text-sm font-bold transition-[transform,background-color] hover:scale-[1.04] ${
        compact ? 'size-9' : 'h-9 px-3 xl:px-4'
      } ${listening.open ? 'bg-fg text-black' : idle}`}
    >
      {listening.live ? <Equalizer /> : <HeadphonesIcon className="size-4" />}
      {!compact && <span className="hidden whitespace-nowrap xl:inline">{label}</span>}
    </button>
  )
}
