import { Fragment, useState, type ReactNode } from 'react'
import { albumCover } from '../lib/catalog'
import { useLang } from '../lib/i18n'
import { usePlayer } from '../lib/player'
import { to, type Route } from '../lib/router'
import Cover from './Cover'
import { Equalizer } from './ui'

type Group = 'career' | 'projects' | 'skills'
type Entry = {
  key: string
  href: string
  title: string
  sub: string
  cover: ReactNode
  playing: boolean
  active: boolean
}
// A group is one or more runs of entries; runs after the first get a labelled separator.
type Run = { label?: string; entries: Entry[] }

// The tab that holds the page a visitor lands on.
function groupOf(route: Route): Group {
  if (route.name === 'single') return 'projects'
  if (route.name === 'playlist') return 'skills'
  return 'career'
}

// The library list, shared by the desktop sidebar and the mobile Library page.
// `compact` keeps only the covers, for the narrow sidebar.
// "Parcours" is selected on arrival; a direct link to a project or a skill opens on that tab instead.
export default function Library({ route, compact = false }: { route: Route; compact?: boolean }) {
  const { t } = useLang()
  const player = usePlayer()
  const [filter, setFilter] = useState<Group | null>(() => groupOf(route))

  const isOpen = (name: Route['name'], id: string) => route.name === name && 'id' in route && route.id === id
  const playingNow = (kind: 'album' | 'single', id: string) => player.isCurrent({ kind, id }) && player.playing
  const albumEntry = (kind: 'job' | 'school') =>
    t.albums
      .filter((a) => a.kind === kind)
      .map((a) => ({
        key: a.id,
        href: to.album(a.id),
        title: a.title,
        sub: kind === 'job' ? `${a.org} • ${a.period}` : `${a.place} • ${a.period}`,
        cover: <Cover id={a.id} title={albumCover(a).coverTitle} />,
        playing: playingNow('album', a.id),
        active: isOpen('album', a.id),
      }))

  const groups: { id: Group; runs: Run[] }[] = [
    // Work and education share a tab, split by a separator.
    {
      id: 'career',
      runs: [{ entries: albumEntry('job') }, { label: t.ui.kinds.school, entries: albumEntry('school') }],
    },
    {
      id: 'projects',
      runs: [
        {
          entries: t.projects.map((p) => ({
            key: p.id,
            href: to.single(p.id),
            title: p.title,
            sub: p.context,
            cover: <Cover id={p.id} title={p.title} image={p.image} />,
            playing: playingNow('single', p.id),
            active: isOpen('single', p.id),
          })),
        },
      ],
    },
    {
      id: 'skills',
      runs: [
        {
          entries: t.playlists.map((pl) => ({
            key: pl.id,
            href: to.playlist(pl.id),
            title: pl.title,
            sub: `${t.ui.playlist} • ${t.ui.toolsCount(pl.items.length)}`,
            cover: <Cover id={pl.id} title={pl.title} />,
            playing: false,
            active: isOpen('playlist', pl.id),
          })),
        },
      ],
    },
  ]

  if (compact) {
    return (
      <ul className="min-h-0 flex-1 overflow-y-auto pb-2">
        {groups.map((group, g) =>
          group.runs.map((run, r) => (
            <Fragment key={`${group.id}-${r}`}>
              {(g > 0 || r > 0) && <li aria-hidden="true" className="mx-3 my-2 h-px bg-line" />}
              {run.entries.map((entry) => (
                <li key={entry.key}>
                  <a
                    href={entry.href}
                    title={entry.title}
                    aria-label={entry.title}
                    aria-current={entry.active ? 'page' : undefined}
                    className={`relative mx-auto block w-fit rounded-md p-1.5 transition-colors ${entry.active ? 'bg-row' : 'hover:bg-raised'}`}
                  >
                    <span className="block size-12 overflow-hidden rounded">{entry.cover}</span>
                    {entry.playing && (
                      <span className="absolute bottom-0.5 right-0.5 rounded-full bg-black/80 p-1">
                        <Equalizer />
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </Fragment>
          )),
        )}
      </ul>
    )
  }

  const shown = filter ? groups.filter((g) => g.id === filter) : groups
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div role="group" aria-label={t.ui.library} className="flex flex-wrap gap-1.5 px-2">
        {groups.map(({ id }) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            onClick={() => setFilter(filter === id ? null : id)}
            className={`rounded-full px-2.5 py-1.5 text-[13px] font-semibold transition-colors ${
              filter === id ? 'bg-fg text-black' : 'bg-row text-fg hover:bg-[#333]'
            }`}
          >
            {t.ui.filters[id]}
          </button>
        ))}
      </div>
      <div className="mt-3 min-h-0 flex-1 overflow-y-auto pb-2">
        {shown.map((group) => (
          <Fragment key={group.id}>
            <h3 className="px-2 pb-1 pt-4 text-xs font-bold uppercase tracking-[0.1em] text-subtle first:pt-1">
              {t.ui.filters[group.id]}
            </h3>
            {group.runs.map((run, r) => (
              <Fragment key={r}>
                {run.label && (
                  <div className="mx-2 mb-1 mt-2 flex items-center gap-3 text-xs font-semibold text-subtle">
                    <span className="h-px flex-1 bg-line" />
                    {run.label}
                    <span className="h-px flex-1 bg-line" />
                  </div>
                )}
                <ul>
                  {run.entries.map((entry) => (
                    <li key={entry.key}>
                      <a
                        href={entry.href}
                        aria-current={entry.active ? 'page' : undefined}
                        className={`flex items-center gap-3 rounded-md p-2 transition-colors ${entry.active ? 'bg-row' : 'hover:bg-raised'}`}
                      >
                        <span className="block size-12 shrink-0 overflow-hidden rounded">{entry.cover}</span>
                        <span className="min-w-0 flex-1">
                          <span className={`block truncate font-semibold ${entry.playing ? 'text-accent' : ''}`}>
                            {entry.title}
                          </span>
                          <span className="block truncate text-sm text-muted">{entry.sub}</span>
                        </span>
                        {entry.playing && <Equalizer className="mr-2" />}
                      </a>
                    </li>
                  ))}
                </ul>
              </Fragment>
            ))}
          </Fragment>
        ))}
      </div>
    </div>
  )
}
