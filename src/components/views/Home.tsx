import { useEffect, useRef, useState } from 'react'
import { ARTIST_COLOUR } from '../../art'
import { cvUrl, links } from '../../content'
import { albumCover } from '../../lib/catalog'
import { useLang } from '../../lib/i18n'
import { to } from '../../lib/router'
import { useViewMeta } from '../../lib/view'
import Cover from '../Cover'
import { ArrowUpRightIcon, CopyIcon, DownloadIcon, MoreIcon } from '../Icons'
import { Card, PlayButton, RoundPortrait, SectionTitle, Shelf, Wash } from '../ui'
import SingleRow from './SingleRow'

export default function Home() {
  const { t } = useLang()
  const [all, setAll] = useState(false)
  const first = { kind: 'single' as const, id: t.projects[0].id }
  useViewMeta(ARTIST_COLOUR, 'Noah Le Veve', first)

  const jobs = t.albums.filter((a) => a.kind === 'job')
  const schools = t.albums.filter((a) => a.kind === 'school')
  const popular = all ? t.projects : t.projects.slice(0, 5)

  return (
    <>
      <header
        className="flex flex-col items-center gap-6 px-6 pb-8 pt-20 @xl:flex-row @xl:items-end @xl:gap-7 @xl:pt-28"
        style={{
          background: `linear-gradient(to bottom, ${ARTIST_COLOUR}, color-mix(in oklab, ${ARTIST_COLOUR} 45%, #121212))`,
        }}
      >
        <RoundPortrait className="size-44 shadow-[0_8px_40px_rgba(0,0,0,0.5)] @3xl:size-56" />
        <div className="min-w-0 text-center @xl:text-left">
          <p className="text-sm font-semibold">{t.ui.artistLabel}</p>
          <h1 className="mt-1 text-[clamp(2.75rem,12cqw,4.5rem)] @xl:text-[clamp(3rem,8.5cqw,6.5rem)] font-black leading-[0.95] tracking-[-0.04em]">
            Noah Le Veve
          </h1>
          <p className="mt-4 text-sm text-fg/85">{t.ui.artistMeta}</p>
        </div>
      </header>

      <Wash colour={ARTIST_COLOUR}>
        <div className="flex items-center gap-6 px-6 py-6">
          <PlayButton item={first} label="Noah Le Veve" />
          <a href={to.contact} className="pill border border-subtle text-fg hover:border-fg">
            {t.ui.contactCta}
          </a>
          <MoreMenu />
        </div>

        <section className="px-3 @xl:px-6">
          <SectionTitle title={t.ui.popular} hint={t.ui.hints.popular} className="px-3 @xl:px-0" />
          <ol className="mt-3">
            {popular.map((p, i) => (
              <SingleRow key={p.id} project={p} index={i + 1} />
            ))}
          </ol>
          {t.projects.length > 5 && (
            <button
              type="button"
              onClick={() => setAll((v) => !v)}
              className="ml-3 mt-4 text-sm font-bold text-muted hover:text-fg @xl:ml-4"
            >
              {all ? t.ui.showLess : t.ui.showMore}
            </button>
          )}
        </section>
      </Wash>

      <div className="px-3">
        <Shelf title={t.ui.discography} hint={t.ui.hints.discography}>
          {jobs.map((a) => {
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

        <Shelf title={t.ui.education} hint={t.ui.hints.education}>
          {schools.map((a) => {
            const c = albumCover(a)
            return (
              <Card
                key={a.id}
                href={to.album(a.id)}
                title={a.title}
                subtitle={`${a.period} • ${a.org}`}
                cover={<Cover id={a.id} title={c.coverTitle} top={c.coverTop} bottom={c.coverBottom} />}
                item={{ kind: 'album', id: a.id }}
              />
            )
          })}
        </Shelf>

        <Shelf title={t.ui.myPlaylists} hint={t.ui.hints.playlists}>
          {t.playlists.map((pl) => (
            <Card
              key={pl.id}
              href={to.playlist(pl.id)}
              title={pl.title}
              subtitle={pl.description}
              cover={<Cover id={pl.id} title={pl.title} />}
            />
          ))}
        </Shelf>
      </div>

      <About />
    </>
  )
}

function About() {
  const { t } = useLang()
  const companies = new Set(t.albums.filter((a) => a.kind === 'job').map((a) => a.org)).size
  const schools = t.albums.filter((a) => a.kind === 'school').length

  return (
    <section className="mt-12 px-6">
      <SectionTitle title={t.ui.about} />
      <div className="mt-4 max-w-4xl rounded-lg bg-raised">
        <div className="p-6 @xl:p-8">
          <p className="text-lg font-bold">
            {companies} {t.ui.stats.companies} • {t.projects.length} {t.ui.stats.projects} • {schools}{' '}
            {t.ui.stats.schools}
          </p>
          <div className="mt-4 space-y-4 leading-7 text-muted">
            {t.about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-8 grid gap-6 @2xl:grid-cols-2">
            <div>
              <h3 className="text-sm font-bold">{t.about.nowTitle}</h3>
              <ul className="mt-2 space-y-1 text-sm text-muted">
                {t.about.now.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold">{t.about.interestsTitle}</h3>
              <p className="mt-2 text-sm text-muted">{t.about.interests.join(', ')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// The "···" menu: resume, email and profiles.
function MoreMenu() {
  const { t, lang } = useLang()
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !ref.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', close)
    }
  }, [open])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${links.email}`
    }
  }

  const item =
    'flex w-full items-center gap-3 rounded-sm px-3 py-2.5 text-left text-sm font-semibold hover:bg-[#3e3e3e]'
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={t.ui.more}
        className="icon-btn size-10"
      >
        <MoreIcon className="size-7" />
      </button>
      {open && (
        <div
          role="menu"
          className="absolute left-0 top-12 z-40 w-64 rounded-md bg-[#282828] p-1 shadow-[0_16px_40px_rgba(0,0,0,0.6)]"
        >
          <a role="menuitem" href={cvUrl(lang)} target="_blank" rel="noopener" className={item}>
            <DownloadIcon className="size-4" />
            {t.ui.cv}
          </a>
          <button role="menuitem" type="button" onClick={copy} className={item}>
            <CopyIcon className="size-4" />
            {copied ? t.ui.copied : t.ui.copyEmail}
          </button>
          <div className="my-1 h-px bg-[#3e3e3e]" />
          {[
            { href: links.linkedin, label: 'LinkedIn' },
            { href: links.github, label: 'GitHub' },
            { href: links.malt, label: 'Malt' },
          ].map((link) => (
            <a
              key={link.href}
              role="menuitem"
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={item}
            >
              <ArrowUpRightIcon className="size-4" />
              {link.label}
            </a>
          ))}
        </div>
      )}
    </div>
  )
}
