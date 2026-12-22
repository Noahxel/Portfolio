import { useState } from 'react'
import { colourOf } from '../../art'
import { albumCover, refInfo } from '../../lib/catalog'
import { useLang } from '../../lib/i18n'
import { to } from '../../lib/router'
import { useViewMeta } from '../../lib/view'
import Cover from '../Cover'
import { SearchIcon } from '../Icons'
import { Card, RefList, SectionTitle, Shelf } from '../ui'
import SingleRow from './SingleRow'

const fold = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

export default function SearchView({ initial }: { initial: string }) {
  const { t } = useLang()
  const [query, setQuery] = useState(initial)
  useViewMeta('#2a2a2a', t.ui.search)

  const q = fold(query.trim())
  const hit = (...fields: string[]) => fields.some((f) => fold(f).includes(q))

  const singles = q ? t.projects.filter((p) => hit(p.title, p.context, p.description, ...p.tags)) : []
  const albums = q
    ? t.albums.filter((a) =>
        hit(a.title, a.org, a.type, a.about, ...a.tags, ...a.tracks.flatMap((x) => [x.title, x.text])),
      )
    : []
  const playlists = q ? t.playlists.filter((p) => hit(p.title, p.description, ...p.items.map((i) => i.name))) : []
  const tools = q ? t.playlists.flatMap((p) => p.items.filter((i) => hit(i.name))) : []
  const none = q && !singles.length && !albums.length && !playlists.length && !tools.length

  const onChange = (value: string) => {
    setQuery(value)
    // Keep the query in the address without stacking history entries.
    window.history.replaceState(null, '', to.search(value.trim()))
  }

  return (
    <div className="px-3 pb-10 pt-20 @xl:px-6">
      <label className="relative mx-3 block max-w-md @xl:mx-0">
        <span className="sr-only">{t.ui.search}</span>
        <SearchIcon className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
        <input
          type="search"
          value={query}
          autoFocus
          onChange={(e) => onChange(e.target.value)}
          placeholder={t.ui.searchPlaceholder}
          className="h-12 w-full rounded-full bg-raised pl-12 pr-4 text-[15px] text-fg placeholder:text-muted hover:bg-row focus:bg-row focus:outline-2 focus:outline-fg"
        />
      </label>

      {!q && (
        <section className="mt-8">
          <h2 className="px-3 text-2xl font-extrabold @xl:px-0">{t.ui.browseAll}</h2>
          <div className="mt-4 grid grid-cols-2 gap-4 px-3 @xl:px-0 @3xl:grid-cols-3 @5xl:grid-cols-4">
            {[
              ...t.playlists.map((p) => ({
                id: p.id,
                title: p.title,
                href: to.playlist(p.id),
                image: undefined as string | undefined,
              })),
              ...t.projects
                .slice(0, 2)
                .map((p) => ({ id: p.id, title: p.title, href: to.single(p.id), image: p.image })),
            ].map((tile) => (
              <a
                key={tile.id}
                href={tile.href}
                className="relative block aspect-[16/9] overflow-hidden rounded-lg p-4 text-xl font-extrabold transition-transform hover:scale-[1.02] @xl:text-2xl"
                style={{ background: colourOf(tile.id) }}
              >
                {tile.title}
                <span className="absolute -bottom-2 -right-4 block w-[42%] rotate-[25deg] overflow-hidden rounded shadow-[0_4px_16px_rgba(0,0,0,0.4)]">
                  <Cover id={tile.id} title={tile.title} image={tile.image} />
                </span>
              </a>
            ))}
          </div>
        </section>
      )}

      {none && <p className="mt-10 px-3 text-lg font-bold @xl:px-0">{t.ui.noResults(query.trim())}</p>}

      {singles.length > 0 && (
        <section className="mt-8">
          <SectionTitle title={t.ui.filters.projects} className="px-3 @xl:px-0" />
          <ol className="mt-3">
            {singles.map((p, i) => (
              <SingleRow key={p.id} project={p} index={i + 1} />
            ))}
          </ol>
        </section>
      )}

      {tools.length > 0 && (
        <section className="mt-8">
          <SectionTitle title={t.ui.skills} className="px-3 @xl:px-0" />
          <ul className="mt-3">
            {tools.map((tool) => {
              const refs = tool.at.map((ref) => refInfo(t, ref)).filter((r) => r !== null)
              return (
                <li key={tool.name} className="rounded-md px-3 py-2.5 hover:bg-row @xl:px-4">
                  <span className="block font-semibold">{tool.name}</span>
                  {refs.length > 0 && (
                    <span className="mt-1.5 block">
                      <RefList refs={refs} />
                    </span>
                  )}
                </li>
              )
            })}
          </ul>
        </section>
      )}

      {albums.length > 0 && (
        <Shelf title={t.ui.filters.career}>
          {albums.map((a) => {
            const c = albumCover(a)
            return (
              <Card
                key={a.id}
                href={to.album(a.id)}
                title={a.title}
                subtitle={`${a.year} • ${a.org}`}
                cover={<Cover id={a.id} title={c.coverTitle} top={c.coverTop} bottom={c.coverBottom} />}
                item={{ kind: 'album', id: a.id }}
              />
            )
          })}
        </Shelf>
      )}

      {playlists.length > 0 && (
        <Shelf title={t.ui.filters.skills}>
          {playlists.map((p) => (
            <Card
              key={p.id}
              href={to.playlist(p.id)}
              title={p.title}
              subtitle={p.description}
              cover={<Cover id={p.id} title={p.title} />}
            />
          ))}
        </Shelf>
      )}
    </div>
  )
}
