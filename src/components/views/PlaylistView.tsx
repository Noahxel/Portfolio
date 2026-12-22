import { colourOf } from '../../art'
import { refInfo } from '../../lib/catalog'
import { useLang } from '../../lib/i18n'
import { to } from '../../lib/router'
import Cover from '../Cover'
import { Card, Dot, MiniAvatar, RefList, Shelf, ViewHeader, Wash } from '../ui'
import NotFound from './NotFound'

// A family of tools. The second column says where each one was used, with links.
export default function PlaylistView({ id }: { id: string }) {
  const { t } = useLang()
  const playlist = t.playlists.find((p) => p.id === id)
  if (!playlist) return <NotFound />

  const colour = colourOf(playlist.id)
  const others = t.playlists.filter((p) => p.id !== playlist.id)

  return (
    <>
      <ViewHeader
        colour={colour}
        kind={`${t.ui.playlist} • ${t.ui.kinds.skills}`}
        title={playlist.title}
        cover={<Cover id={playlist.id} title={playlist.title} />}
        description={playlist.description}
        meta={
          <>
            <MiniAvatar />
            <a href={to.home} className="font-bold hover:underline">
              Noah Le Veve
            </a>
            <Dot />
            <span>{t.ui.toolsCount(playlist.items.length)}</span>
          </>
        }
      />
      <Wash colour={colour}>
        <div className="px-3 pt-6 @xl:px-6">
          <div className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-4 border-b border-line px-3 pb-2 text-sm text-muted @2xl:grid-cols-[1.75rem_minmax(0,1fr)_minmax(0,1.4fr)] @xl:px-4">
            <span className="text-center">#</span>
            <span>{t.ui.colTitle}</span>
            <span className="hidden @2xl:block">{t.ui.colUsedIn}</span>
          </div>
          <ol className="mt-3">
            {playlist.items.map((entry, i) => {
              const refs = entry.at.map((ref) => refInfo(t, ref)).filter((r) => r !== null)
              return (
                <li
                  key={entry.name}
                  className="grid grid-cols-[1.75rem_minmax(0,1fr)] items-center gap-x-4 gap-y-1 rounded-md px-3 py-3 hover:bg-row @2xl:grid-cols-[1.75rem_minmax(0,1fr)_minmax(0,1.4fr)] @xl:px-4"
                >
                  <span className="text-center tabular-nums text-muted">{i + 1}</span>
                  <span className="font-semibold">{entry.name}</span>
                  <span className="col-start-2 @2xl:col-start-auto">
                    <RefList refs={refs} />
                  </span>
                </li>
              )
            })}
          </ol>
        </div>

        <div className="px-3">
          <Shelf title={t.ui.myPlaylists} hint={t.ui.hints.playlists}>
            {others.map((p) => (
              <Card
                key={p.id}
                href={to.playlist(p.id)}
                title={p.title}
                subtitle={p.description}
                cover={<Cover id={p.id} title={p.title} />}
              />
            ))}
          </Shelf>
        </div>
      </Wash>
    </>
  )
}
