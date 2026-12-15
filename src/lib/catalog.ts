import type { Album, Content, Project } from '../content'
import { to } from './router'

// Something the player can hold: an album (job or school) or a single (project).
export type Playable = { kind: 'album' | 'single'; id: string }

export type PlayableInfo = {
  id: string
  kind: 'album' | 'single'
  title: string
  subtitle: string
  href: string
  image?: string
  coverTitle: string
  coverTop?: string
  coverBottom?: string
}

// Durations are honest: a track lasts as long as it takes to read its text aloud.
const WORDS_PER_SECOND = 2.5
export const readSeconds = (text: string) => Math.max(5, Math.round(text.trim().split(/\s+/).length / WORDS_PER_SECOND))
export const clock = (seconds: number) => {
  const s = Math.max(0, Math.floor(seconds))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

export const lyricLines = (p: Project) =>
  [p.description, p.detail ?? '']
    .join(' ')
    .split(/(?<=[.!?])\s+/)
    .filter(Boolean)

export const segments = (item: Playable, t: Content): number[] => {
  if (item.kind === 'album')
    return t.albums.find((a) => a.id === item.id)?.tracks.map((tr) => readSeconds(tr.text)) ?? []
  const p = t.projects.find((x) => x.id === item.id)
  return p ? lyricLines(p).map(readSeconds) : []
}

export const durationOf = (item: Playable, t: Content) => segments(item, t).reduce((a, b) => a + b, 0)

// Index of the track (or lyric line) playing at `elapsed` seconds.
export function segmentAt(lengths: number[], elapsed: number) {
  let end = 0
  for (let i = 0; i < lengths.length; i++) {
    end += lengths[i]
    if (elapsed < end) return i
  }
  return lengths.length - 1
}

export const albumCover = (a: Album) => ({
  coverTitle: a.short ?? a.org,
  coverTop: a.kind === 'job' ? a.year : a.type,
  coverBottom: a.kind === 'job' ? a.type : a.period,
})

export function albumInfo(a: Album): PlayableInfo {
  return {
    id: a.id,
    kind: 'album',
    title: a.title,
    subtitle: `${a.org} • ${a.period}`,
    href: to.album(a.id),
    ...albumCover(a),
  }
}

export function singleInfo(p: Project): PlayableInfo {
  return {
    id: p.id,
    kind: 'single',
    title: p.title,
    subtitle: p.context,
    href: to.single(p.id),
    image: p.image,
    coverTitle: p.title,
  }
}

export function info(t: Content, item: Playable): PlayableInfo | null {
  if (item.kind === 'album') {
    const a = t.albums.find((x) => x.id === item.id)
    return a ? albumInfo(a) : null
  }
  const p = t.projects.find((x) => x.id === item.id)
  return p ? singleInfo(p) : null
}

// Listening order for next / previous: projects first, then jobs, then schools.
export function queue(t: Content): Playable[] {
  return [
    ...t.projects.map((p) => ({ kind: 'single' as const, id: p.id })),
    ...t.albums.filter((a) => a.kind === 'job').map((a) => ({ kind: 'album' as const, id: a.id })),
    ...t.albums.filter((a) => a.kind === 'school').map((a) => ({ kind: 'album' as const, id: a.id })),
  ]
}

// Where a tool was used: the id may be an album or a single.
export type Ref = { id: string; name: string; href: string; cover: PlayableInfo }

export function refInfo(t: Content, id: string): Ref | null {
  const a = t.albums.find((x) => x.id === id)
  if (a) return { id, name: a.refName ?? a.org, href: to.album(id), cover: albumInfo(a) }
  const p = t.projects.find((x) => x.id === id)
  return p ? { id, name: p.title, href: to.single(id), cover: singleInfo(p) } : null
}
