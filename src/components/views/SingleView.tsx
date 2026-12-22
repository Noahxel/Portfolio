import { colourOf } from '../../art'
import { clock, durationOf, lyricLines, segmentAt, segments } from '../../lib/catalog'
import { useLang } from '../../lib/i18n'
import { usePlayer } from '../../lib/player'
import { to } from '../../lib/router'
import Cover from '../Cover'
import { ArrowUpRightIcon, LockIcon, TrophyIcon } from '../Icons'
import { Card, Dot, MiniAvatar, PlayButton, Shelf, ViewHeader, Wash } from '../ui'
import NotFound from './NotFound'

// A project as a single: the description becomes the lyrics, the stack the credits.
export default function SingleView({ id }: { id: string }) {
  const { t } = useLang()
  const player = usePlayer()
  const project = t.projects.find((p) => p.id === id)
  const item = { kind: 'single' as const, id }
  const loaded = player.isCurrent(item)
  const playing = loaded && player.playing

  // The lyrics follow the player clock: each line lasts as long as it takes to read it.
  const lines = project ? lyricLines(project) : []
  const line = loaded ? segmentAt(segments(item, t), player.elapsed) : -1

  if (!project) return <NotFound />
  const colour = colourOf(project.id)
  const others = t.projects.filter((p) => p.id !== project.id)

  return (
    <>
      <ViewHeader
        colour={colour}
        kind={`${t.ui.single} • ${t.ui.kinds.project}`}
        title={project.title}
        item={item}
        cover={<Cover id={project.id} title={project.title} image={project.image} />}
        meta={
          <>
            <MiniAvatar />
            <a href={to.home} className="font-bold hover:underline">
              Noah Le Veve
            </a>
            <Dot />
            <span>{project.year}</span>
            <Dot />
            <span>{project.context}</span>
            <Dot />
            <span>{clock(durationOf(item, t))}</span>
          </>
        }
      />
      <Wash colour={colour}>
        <div className="flex flex-wrap items-center gap-4 px-6 py-6">
          <PlayButton item={item} label={project.title} />
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`pill ${link.kind === 'site' ? 'bg-fg text-black' : 'border border-subtle text-fg hover:border-fg'}`}
            >
              {link.kind === 'site' ? t.ui.site : t.ui.code}
              <ArrowUpRightIcon className="size-4" />
            </a>
          ))}
          {project.note && (
            <span className="inline-flex items-center gap-1.5 text-sm text-muted">
              <LockIcon className="size-4" />
              {project.note}
            </span>
          )}
          {(project.prize || project.status) && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/60 px-3 py-1 text-sm font-semibold text-accent">
              {project.prize && <TrophyIcon className="size-4" />}
              {project.prize ?? project.status}
            </span>
          )}
        </div>

        <div className="grid gap-6 px-6 @4xl:grid-cols-[minmax(0,1fr)_22rem]">
          <section
            aria-label={t.ui.lyrics}
            className="rounded-lg p-6 @xl:p-8"
            style={{ background: `color-mix(in oklab, ${colour} 75%, #000)` }}
          >
            <h2 className="text-lg font-bold">{t.ui.lyrics}</h2>
            <div className="mt-4 space-y-3">
              {lines.map((text, i) => (
                <p
                  key={text}
                  className={`text-xl font-bold leading-snug transition-colors duration-500 @xl:text-2xl ${
                    !loaded || (!playing && player.elapsed === 0)
                      ? 'text-fg'
                      : i === line
                        ? 'text-fg'
                        : i < line
                          ? 'text-fg/70'
                          : 'text-fg/35'
                  }`}
                >
                  {text}
                </p>
              ))}
            </div>
          </section>

          <aside className="flex flex-col gap-6">
            <section className="rounded-lg bg-raised p-5">
              <h2 className="text-lg font-bold">{t.ui.credits}</h2>
              <dl className="mt-4 space-y-4 text-sm">
                <div>
                  <dt className="font-semibold">Noah Le Veve</dt>
                  <dd className="text-muted">{project.context}</dd>
                </div>
                <div>
                  <dt className="font-semibold">{t.ui.stack}</dt>
                  <dd className="text-muted">{project.tags.join(', ')}</dd>
                </div>
              </dl>
            </section>
            <img src={project.image} alt={project.imageAlt} loading="lazy" className="w-full rounded-lg" />
          </aside>
        </div>

        <div className="px-3">
          <Shelf title={t.ui.moreBy}>
            {others.map((p) => (
              <Card
                key={p.id}
                href={to.single(p.id)}
                title={p.title}
                subtitle={`${p.year} • ${t.ui.kinds.project}`}
                cover={<Cover id={p.id} title={p.title} image={p.image} />}
                item={{ kind: 'single', id: p.id }}
              />
            ))}
          </Shelf>
        </div>
      </Wash>
    </>
  )
}
