import { colourOf } from '../../art'
import { albumCover, clock, durationOf, segmentAt, segments } from '../../lib/catalog'
import { useLang } from '../../lib/i18n'
import { usePlayer } from '../../lib/player'
import { to } from '../../lib/router'
import Cover from '../Cover'
import { ClockIcon } from '../Icons'
import { Card, Dot, Equalizer, MiniAvatar, PlayButton, Shelf, ViewHeader, Wash } from '../ui'
import NotFound from './NotFound'

// A job or a school: each track is one thing I did there.
export default function AlbumView({ id }: { id: string }) {
  const { t, lang } = useLang()
  const player = usePlayer()
  const album = t.albums.find((a) => a.id === id)
  if (!album) return <NotFound />

  const colour = colourOf(album.id)
  const item = { kind: 'album' as const, id: album.id }
  const cover = albumCover(album)
  const others = t.albums.filter((a) => a.kind === album.kind && a.id !== album.id)
  const lengths = segments(item, t)
  const loaded = player.isCurrent(item)
  const playingTrack = loaded ? segmentAt(lengths, player.elapsed) : -1

  return (
    <>
      <ViewHeader
        colour={colour}
        kind={`${t.ui.album} • ${album.kind === 'job' ? t.ui.kinds.job : t.ui.kinds.school}`}
        title={album.title}
        item={item}
        cover={<Cover id={album.id} title={cover.coverTitle} top={cover.coverTop} bottom={cover.coverBottom} />}
        description={`${album.about}, ${album.place}`}
        meta={
          <>
            <MiniAvatar />
            <a href={to.home} className="font-bold hover:underline">
              Noah Le Veve
            </a>
            <Dot />
            <span className="font-semibold">{album.org}</span>
            <Dot />
            {album.kind === 'job' && (
              <>
                <span>{album.type}</span>
                <Dot />
              </>
            )}
            <span>{album.period}</span>
            <Dot />
            <span>
              {t.ui.tracks(album.tracks.length)}, {clock(durationOf(item, t))}
            </span>
          </>
        }
      />
      <Wash colour={colour}>
        <div className="px-6 py-6">
          <PlayButton item={item} label={album.title} />
        </div>

        <div className="px-3 @xl:px-6">
          <div className="grid grid-cols-[1.75rem_1fr_3rem] gap-4 border-b border-line px-3 pb-2 text-sm text-muted @xl:px-4">
            <span className="text-center">#</span>
            <span>{t.ui.colTitle}</span>
            <span className="flex justify-end" title={t.ui.readingTime}>
              <ClockIcon className="size-4" />
              <span className="sr-only">{t.ui.readingTime}</span>
            </span>
          </div>
          <ol className="mt-3">
            {album.tracks.map((track, i) => {
              const now = i === playingTrack
              return (
                <li
                  key={track.title}
                  aria-current={now ? 'true' : undefined}
                  className="grid grid-cols-[1.75rem_1fr_3rem] gap-4 rounded-md px-3 py-3 hover:bg-row @xl:px-4"
                >
                  <span className={`flex justify-center pt-1 tabular-nums ${now ? 'text-accent' : 'text-muted'}`}>
                    {now && player.playing ? <Equalizer /> : i + 1}
                  </span>
                  <span>
                    <span className={`block font-semibold ${now ? 'text-accent' : ''}`}>{track.title}</span>
                    <span className="mt-1 block max-w-3xl text-sm leading-6 text-muted">{track.text}</span>
                  </span>
                  <span className="pt-0.5 text-right text-sm tabular-nums text-muted">{clock(lengths[i])}</span>
                </li>
              )
            })}
          </ol>

          <div className="mt-8 px-3 text-sm text-muted @xl:px-4">
            <p className="font-semibold text-fg/90">{album.period}</p>
            {album.tags.length > 0 && (
              <p className="mt-1">
                {t.ui.stack}
                {lang === 'fr' ? ' : ' : ': '}
                {album.tags.join(', ')}
              </p>
            )}
            <p className="mt-1 text-xs">
              ℗ {album.year} {album.org}, {album.place}
            </p>
          </div>
        </div>

        {others.length > 0 && (
          <div className="px-3">
            <Shelf title={t.ui.moreBy}>
              {others.map((a) => {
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
          </div>
        )}
      </Wash>
    </>
  )
}
