// Cover art and header colours, one entry per album, single and playlist.
export type Pattern =
  | 'rings'
  | 'bars'
  | 'blocks'
  | 'trail'
  | 'contour'
  | 'stripes'
  | 'grid'
  | 'dots'
  // Playlist illustrations, one per skill area.
  | 'browser'
  | 'phones'
  | 'servers'
  | 'database'
  | 'cloud'
  | 'cubes'
  | 'bubbles'
export type Art = { bg: string; fg: string; pattern?: Pattern }

export const ACCENT = '#ff6b45'
export const ARTIST_COLOUR = '#8c7f66'

export const art: Record<string, Art> = {
  // Jobs and schools
  'etna-lead': { bg: ACCENT, fg: '#2a0f06', pattern: 'rings' },
  'etna-intern': { bg: '#c8243a', fg: '#ffeef0', pattern: 'bars' },
  'etna-assistant': { bg: '#f2c14e', fg: '#2a1c00', pattern: 'blocks' },
  moove: { bg: '#e6d8bd', fg: '#1d1a14', pattern: 'trail' },
  optivvia: { bg: '#0f6e63', fg: '#e3fff8', pattern: 'contour' },
  'direct-emploi': { bg: '#2747b8', fg: '#eef2ff', pattern: 'stripes' },
  epitech: { bg: '#1f2a44', fg: '#dfe7ff', pattern: 'grid' },
  bit: { bg: '#a3192b', fg: '#ffe9c7', pattern: 'dots' },
  // Playlists
  'front-end': { bg: '#e8467c', fg: '#fff4f8', pattern: 'browser' },
  mobile: { bg: '#1b8fa0', fg: '#effdff', pattern: 'phones' },
  'back-end': { bg: '#4f7d23', fg: '#f3ffe6', pattern: 'servers' },
  data: { bg: '#c98a1b', fg: '#2b1b00', pattern: 'database' },
  cloud: { bg: '#33415c', fg: '#e6edff', pattern: 'cloud' },
  also: { bg: '#d4561d', fg: '#fff1e8', pattern: 'cubes' },
  languages: { bg: '#6b5b4b', fg: '#fff6ea', pattern: 'bubbles' },
  // Singles: only the header colour, the cover is the project's own image.
  xrpl: { bg: '#24357a', fg: '#fff' },
  'cube-monde': { bg: '#3f7d3c', fg: '#fff' },
  epiplace: { bg: '#b8452a', fg: '#fff' },
  area: { bg: '#36425a', fg: '#fff' },
  'r-type': { bg: '#3a3384', fg: '#fff' },
  zappy: { bg: '#2f8a4e', fg: '#fff' },
}

export const colourOf = (id: string) => art[id]?.bg ?? '#535353'
