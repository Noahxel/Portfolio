import type { Project } from '../../content'
import { clock, durationOf } from '../../lib/catalog'
import { useLang } from '../../lib/i18n'
import { usePlayer } from '../../lib/player'
import { to } from '../../lib/router'
import { PauseIcon, PlayIcon, TrophyIcon } from '../Icons'
import { Equalizer, Thumb } from '../ui'

// One row of "Popular": number (play on hover), cover, title, context, duration.
export default function SingleRow({ project: p, index }: { project: Project; index: number }) {
  const { t } = useLang()
  const player = usePlayer()
  const item = { kind: 'single' as const, id: p.id }
  const current = player.isCurrent(item)
  const playing = current && player.playing

  return (
    <li className="group relative grid min-h-14 grid-cols-[1.75rem_minmax(0,1fr)_auto] items-center gap-4 rounded-md px-3 py-2 hover:bg-row @2xl:grid-cols-[1.75rem_minmax(11rem,1fr)_minmax(0,1.6fr)_3rem] @xl:px-4 @7xl:grid-cols-[1.75rem_minmax(11rem,26rem)_minmax(0,1fr)_3rem]">
      <span className="relative z-10 flex justify-center text-muted">
        <span className={`tabular-nums group-hover:hidden ${current ? 'text-accent' : ''}`}>
          {playing ? <Equalizer /> : index}
        </span>
        <button
          type="button"
          onClick={() => player.play(item)}
          aria-label={`${playing ? t.ui.pause : t.ui.play} ${p.title}`}
          className="hidden text-fg group-hover:block focus-visible:block"
        >
          {playing ? <PauseIcon className="size-4" /> : <PlayIcon className="size-4" />}
        </button>
      </span>
      <span className="flex min-w-0 items-center gap-3">
        <Thumb id={p.id} title={p.title} image={p.image} />
        <span className="min-w-0">
          <a
            href={to.single(p.id)}
            className={`block truncate font-semibold after:absolute after:inset-0 hover:underline ${current ? 'text-accent' : ''}`}
          >
            {p.title}
          </a>
          {(p.prize || p.status) && (
            <span className="mt-0.5 flex items-center gap-1 truncate text-xs text-muted">
              {p.prize && <TrophyIcon className="size-3 shrink-0 text-accent" />}
              {p.prize ?? p.status}
            </span>
          )}
        </span>
      </span>
      <span className="hidden text-sm leading-5 text-muted @2xl:line-clamp-2">{p.context}</span>
      <span className="text-right text-sm tabular-nums text-muted">{clock(durationOf(item, t))}</span>
    </li>
  )
}
