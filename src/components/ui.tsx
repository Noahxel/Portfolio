import { Fragment, type ReactNode } from 'react'
import { photoUrl } from '../content'
import type { Playable, Ref } from '../lib/catalog'
import { useLang } from '../lib/i18n'
import { usePlayer } from '../lib/player'
import { useViewMeta } from '../lib/view'
import Cover from './Cover'
import { PauseIcon, PlayIcon } from './Icons'

// Three bars that bounce while something plays.
export function Equalizer({ paused = false, className = '' }: { paused?: boolean; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`eq inline-flex h-3.5 items-end gap-[2px] ${paused ? 'paused' : ''} ${className}`}
    >
      <span className="h-full w-[3px] rounded-sm bg-accent" />
      <span className="h-full w-[3px] rounded-sm bg-accent" />
      <span className="h-full w-[3px] rounded-sm bg-accent" />
    </span>
  )
}

type PlayButtonProps = { item: Playable; label: string; size?: 'md' | 'lg'; className?: string }

// The round accent button. Pressing it on the item already loaded toggles pause.
export function PlayButton({ item, label, size = 'lg', className = '' }: PlayButtonProps) {
  const { t } = useLang()
  const player = usePlayer()
  const active = player.isCurrent(item) && player.playing
  const dim = size === 'lg' ? 'size-14' : 'size-12'
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        player.play(item)
      }}
      aria-label={`${active ? t.ui.pause : t.ui.play} ${label}`}
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-accent text-black shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-transform hover:scale-105 hover:bg-accent-hi ${dim} ${className}`}
    >
      {active ? <PauseIcon className="size-6" /> : <PlayIcon className="size-6" />}
    </button>
  )
}

type CardProps = {
  href: string
  title: string
  subtitle: string
  cover: ReactNode
  item?: Playable
}

// Album / playlist tile. The play button slides up on hover, like on the desktop player.
// The title link stretches over the whole tile; the play button sits above it, never inside it.
export function Card({ href, title, subtitle, cover, item }: CardProps) {
  return (
    <div className="group relative rounded-md p-3 transition-colors hover:bg-raised">
      <div className="relative overflow-hidden rounded-md shadow-[0_8px_24px_rgba(0,0,0,0.5)]">
        {cover}
        {item && (
          <PlayButton
            item={item}
            label={title}
            size="md"
            className="absolute bottom-2 right-2 z-10 translate-y-2 opacity-0 transition-all focus-visible:translate-y-0 focus-visible:opacity-100 group-hover:translate-y-0 group-hover:opacity-100"
          />
        )}
      </div>
      <a href={href} className="mt-3 block truncate font-bold after:absolute after:inset-0 after:rounded-md">
        {title}
      </a>
      <p className="mt-1 line-clamp-2 text-sm text-muted">{subtitle}</p>
    </div>
  )
}

type ShelfProps = { title: string; hint?: string; children: ReactNode }

// A row of tiles. `hint` says in plain words what the music term stands for.
export function Shelf({ title, hint, children }: ShelfProps) {
  return (
    <section className="mt-10 @3xl:mt-12">
      <SectionTitle title={title} hint={hint} className="mb-2 px-3" />
      <div className="grid grid-cols-2 @xl:grid-cols-[repeat(auto-fill,minmax(clamp(10.5rem,13cqw,13.5rem),1fr))]">
        {children}
      </div>
    </section>
  )
}

export function SectionTitle({ title, hint, className = '' }: { title: string; hint?: string; className?: string }) {
  return (
    <h2 className={`flex flex-wrap items-baseline gap-x-3 ${className}`}>
      <span className="text-2xl font-extrabold tracking-[-0.01em]">{title}</span>
      {hint && <span className="text-sm font-semibold text-muted">{hint}</span>}
    </h2>
  )
}

type HeaderProps = {
  colour: string
  kind: string
  title: string
  cover: ReactNode
  meta: ReactNode
  description?: ReactNode
  item?: Playable
}

// Coloured header shared by album, single and playlist pages.
export function ViewHeader({ colour, kind, title, cover, meta, description, item }: HeaderProps) {
  useViewMeta(colour, title, item)
  const big =
    title.length > 26
      ? 'text-4xl @xl:text-5xl'
      : title.length > 14
        ? 'text-5xl @xl:text-6xl'
        : 'text-6xl @xl:text-7xl @4xl:text-8xl'
  return (
    <header
      className="flex flex-col items-center gap-6 px-6 pb-7 pt-20 @xl:flex-row @xl:items-end @xl:gap-7 @xl:pt-24"
      style={{ background: `linear-gradient(to bottom, ${colour}, color-mix(in oklab, ${colour} 45%, #121212))` }}
    >
      <div className="w-48 shrink-0 overflow-hidden rounded-md shadow-[0_8px_40px_rgba(0,0,0,0.55)] @3xl:w-56">
        {cover}
      </div>
      <div className="min-w-0 self-stretch @xl:self-end">
        <p className="text-sm font-semibold">{kind}</p>
        <h1 className={`mt-2 font-black leading-[0.95] tracking-[-0.035em] [overflow-wrap:break-word] ${big}`}>
          {title}
        </h1>
        {description && <p className="mt-4 max-w-3xl text-sm text-fg/75">{description}</p>}
        <div className="mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm">{meta}</div>
      </div>
    </header>
  )
}

// The soft continuation of the header colour behind the action bar.
export function Wash({ colour, children }: { colour: string; children: ReactNode }) {
  return (
    <div
      style={{ background: `linear-gradient(to bottom, color-mix(in oklab, ${colour} 30%, #121212), #121212 240px)` }}
    >
      {children}
    </div>
  )
}

export function Dot() {
  return (
    <span aria-hidden="true" className="text-fg/70">
      •
    </span>
  )
}

export function MiniAvatar() {
  return <RoundPortrait className="size-6" />
}

// The photo in a circle, centred on the face. Only cropped and scaled: the photo itself is untouched.
// Face centre measured on the 552x713 photo (2026-12-22): (282, 331); the circle shows a 540px square around it,
// the same framing as the previous photo (eyes on the middle line, same room above the head).
export function RoundPortrait({ className = '' }: { className?: string }) {
  const { t } = useLang()
  return (
    <span className={`relative block shrink-0 overflow-hidden rounded-full bg-[#d2cec2] ${className}`}>
      <img
        src={photoUrl}
        alt={t.ui.photoAlt}
        width={552}
        height={713}
        className="absolute max-w-none"
        style={{ width: '102.222%', left: '-2.222%', top: '-11.296%' }}
      />
    </span>
  )
}

// Where a skill was used: plain links separated by commas.
// Names come from `refName`, so the three ETNA roles read "ETNA (stage)", "ETNA (freelance)"…
// A name and its comma never split; the space after the comma is where the line may break.
export function RefList({ refs }: { refs: Ref[] }) {
  return (
    <span className="text-sm text-muted">
      {refs.map((ref, i) => (
        <Fragment key={ref.id}>
          <span className="whitespace-nowrap">
            <a href={ref.href} className="transition-colors hover:text-fg hover:underline">
              {ref.name}
            </a>
            {i < refs.length - 1 && ','}
          </span>
          {i < refs.length - 1 && ' '}
        </Fragment>
      ))}
    </span>
  )
}

// Square cover used in lists: the project image or the generated art.
export function Thumb({
  id,
  title,
  image,
  size = 'size-10',
}: {
  id: string
  title: string
  image?: string
  size?: string
}) {
  return (
    <span className={`block shrink-0 overflow-hidden rounded ${size}`}>
      <Cover id={id} title={title} image={image} />
    </span>
  )
}
