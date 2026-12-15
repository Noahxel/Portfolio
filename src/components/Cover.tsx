import type { ReactNode } from 'react'
import { art, type Pattern } from '../art'

type CoverProps = { id: string; title: string; top?: string; bottom?: string; image?: string; className?: string }

// Square cover. Projects use their own screenshot; everything else gets typographic art.
export default function Cover({ id, title, top, bottom, image, className = '' }: CoverProps) {
  if (image) {
    return <img src={image} alt="" loading="lazy" className={`aspect-square w-full object-cover ${className}`} />
  }
  const a = art[id] ?? { bg: '#333', fg: '#fff' }
  // Longest word decides the size, so a word never has to break inside itself.
  const longest = Math.max(...title.split(' ').map((w) => w.length))
  const size =
    longest > 9 ? 'text-[12cqw]' : longest > 7 ? 'text-[15.5cqw]' : longest > 5 ? 'text-[18cqw]' : 'text-[24cqw]'

  return (
    <div
      aria-hidden="true"
      className={`relative aspect-square w-full overflow-hidden @container ${className}`}
      style={{ background: a.bg, color: a.fg }}
    >
      {a.pattern && (
        <svg
          viewBox="0 0 100 100"
          className={`absolute inset-0 size-full ${illustrations.has(a.pattern) ? 'opacity-45' : 'opacity-30'}`}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {illustrations.has(a.pattern) ? (
            // Playlist drawings stay small, centred above the title.
            <g transform="translate(15 13) scale(0.7)">{patterns[a.pattern]}</g>
          ) : (
            patterns[a.pattern]
          )}
        </svg>
      )}
      {top && (
        <span className="absolute left-[7cqw] top-[6cqw] text-[6.5cqw] font-bold uppercase tracking-[0.08em]">
          {top}
        </span>
      )}
      <span className="absolute inset-x-[7cqw] bottom-[6cqw]">
        <span className={`block font-black leading-[0.86] tracking-[-0.03em] [overflow-wrap:break-word] ${size}`}>
          {title}
        </span>
        {bottom && <span className="mt-[2.5cqw] block text-[6.5cqw] font-semibold opacity-80">{bottom}</span>}
      </span>
    </div>
  )
}

const range = (n: number) => Array.from({ length: n }, (_, i) => i)

function cube(x: number, y: number, s: number) {
  const w = s * 0.866
  return (
    <g key={`${x}-${y}`} strokeWidth="2">
      <path
        d={`M${x},${y - s} L${x + w},${y - s / 2} L${x},${y} L${x - w},${y - s / 2} Z`}
        fill="currentColor"
        fillOpacity="0.35"
      />
      <path d={`M${x - w},${y - s / 2} L${x},${y} L${x},${y + s} L${x - w},${y + s / 2} Z`} />
      <path
        d={`M${x + w},${y - s / 2} L${x},${y} L${x},${y + s} L${x + w},${y + s / 2} Z`}
        fill="currentColor"
        fillOpacity="0.15"
      />
    </g>
  )
}

const illustrations = new Set<Pattern>(['browser', 'phones', 'servers', 'database', 'cloud', 'cubes', 'bubbles'])

const patterns: Record<Pattern, ReactNode> = {
  rings: range(9).map((i) => <circle key={i} cx="82" cy="16" r={8 + i * 11} strokeWidth="2.2" />),
  bars: range(10).map((i) => {
    const h = [34, 58, 22, 70, 46, 80, 30, 62, 40, 52][i]
    return <rect key={i} x={6 + i * 9.4} y={6} width="5" height={h} fill="currentColor" stroke="none" />
  }),
  blocks: range(16).map((i) => (
    <rect
      key={i}
      x={(i * 37) % 90}
      y={(i * 23) % 60}
      width={i % 3 === 0 ? 14 : 8}
      height={i % 3 === 0 ? 14 : 8}
      fill="currentColor"
      stroke="none"
    />
  )),
  trail: range(5).map((i) => (
    <path key={i} d={`M-10,${70 - i * 9} C30,${40 - i * 9} 60,${20 - i * 9} 115,${-10 - i * 9}`} strokeWidth="2" />
  )),
  contour: range(7).map((i) => (
    <ellipse
      key={i}
      cx="66"
      cy="30"
      rx={6 + i * 9}
      ry={4 + i * 6}
      transform={`rotate(${-20 + i * 4} 66 30)`}
      strokeWidth="1.8"
    />
  )),
  stripes: range(14).map((i) => <line key={i} x1={-40 + i * 10} y1="0" x2={i * 10} y2="60" strokeWidth="3" />),
  grid: range(11).map((i) => (
    <g key={i} strokeWidth="1">
      <line x1={i * 10} y1="0" x2={i * 10} y2="100" />
      <line x1="0" y1={i * 10} x2="100" y2={i * 10} />
    </g>
  )),
  dots: range(49).map((i) => (
    <circle key={i} cx={8 + (i % 7) * 14} cy={6 + Math.floor(i / 7) * 9} r="2.4" fill="currentColor" stroke="none" />
  )),
  browser: (
    <g strokeWidth="2.4">
      <rect x="12" y="8" width="76" height="50" rx="4" />
      <line x1="12" y1="17" x2="88" y2="17" />
      {[18, 23, 28].map((cx) => (
        <circle key={cx} cx={cx} cy="12.5" r="1.6" fill="currentColor" stroke="none" />
      ))}
      <rect x="19" y="23" width="30" height="5" rx="1.5" fill="currentColor" stroke="none" />
      <rect x="19" y="32" width="38" height="2.6" rx="1.3" fill="currentColor" stroke="none" />
      <rect x="19" y="38" width="32" height="2.6" rx="1.3" fill="currentColor" stroke="none" />
      <rect x="19" y="45" width="15" height="6" rx="3" fill="currentColor" stroke="none" />
      <rect x="62" y="23" width="20" height="28" rx="2" />
      <path d="M64 48l6-8 4 5 3-3 4 6" strokeWidth="2" />
    </g>
  ),
  phones: (
    <g strokeWidth="2.4">
      <rect x="18" y="6" width="27" height="52" rx="5" />
      <line x1="28" y1="10.5" x2="35" y2="10.5" />
      <rect x="23" y="16" width="17" height="11" rx="1.5" fill="currentColor" stroke="none" />
      <rect x="23" y="31" width="17" height="2.4" rx="1.2" fill="currentColor" stroke="none" />
      <rect x="23" y="36" width="12" height="2.4" rx="1.2" fill="currentColor" stroke="none" />
      <rect x="23" y="44" width="17" height="7" rx="3.5" />
      <g transform="rotate(10 67 33)">
        <rect x="54" y="8" width="27" height="52" rx="5" />
        {range(9).map((i) => (
          <rect
            key={i}
            x={59 + (i % 3) * 6.5}
            y={16 + Math.floor(i / 3) * 6.5}
            width="4.5"
            height="4.5"
            rx="1.2"
            fill="currentColor"
            stroke="none"
          />
        ))}
      </g>
    </g>
  ),
  servers: (
    <g strokeWidth="2.4">
      {range(3).map((i) => (
        <g key={i}>
          <rect x="18" y={8 + i * 16} width="64" height="12" rx="2.5" />
          <circle cx="25" cy={14 + i * 16} r="1.8" fill="currentColor" stroke="none" />
          <circle cx="31" cy={14 + i * 16} r="1.8" fill="currentColor" stroke="none" />
          <line x1="50" y1={12.5 + i * 16} x2="76" y2={12.5 + i * 16} strokeWidth="1.6" />
          <line x1="50" y1={15.5 + i * 16} x2="76" y2={15.5 + i * 16} strokeWidth="1.6" />
        </g>
      ))}
    </g>
  ),
  database: (
    <g strokeWidth="2.4">
      <ellipse cx="50" cy="12" rx="26" ry="7" fill="currentColor" fillOpacity="0.3" />
      <path d="M24 12v38a26 7 0 0 0 52 0V12" />
      <path d="M24 25a26 7 0 0 0 52 0M24 38a26 7 0 0 0 52 0" />
    </g>
  ),
  cloud: (
    <g strokeWidth="2.4" transform="translate(0 -5)">
      <path d="M28 40h46a10 10 0 0 0 0-20a14 14 0 0 0-26-6a11 11 0 0 0-20 7a9.5 9.5 0 0 0 0 19z" />
      <path d="M43 59c-6 0-6-9 0-9c6 0 10 9 16 9c6 0 6-9 0-9c-6 0-10 9-16 9z" />
    </g>
  ),
  cubes: <>{[cube(38, 22, 13), cube(62, 22, 13), cube(50, 42, 13)]}</>,
  bubbles: (
    <g strokeWidth="2.4">
      <path d="M20 8h34a7 7 0 0 1 7 7v10a7 7 0 0 1-7 7H31l-8 7v-7h-3a7 7 0 0 1-7-7V15a7 7 0 0 1 7-7z" />
      <path d="M48 30h33a7 7 0 0 1 7 7v10a7 7 0 0 1-7 7h-3v7l-8-7H48a7 7 0 0 1-7-7V37a7 7 0 0 1 7-7z" />
      <text x="37" y="24.5" textAnchor="middle" fontSize="11" fontWeight="800" fill="currentColor" stroke="none">
        FR
      </text>
      <text x="64.5" y="46.5" textAnchor="middle" fontSize="11" fontWeight="800" fill="currentColor" stroke="none">
        EN
      </text>
      <text x="20" y="54" textAnchor="middle" fontSize="9" fontWeight="800" fill="currentColor" stroke="none">
        ES
      </text>
    </g>
  ),
}
