import type { ReactNode } from 'react'

type IconProps = { className?: string }

function Stroke({ className = 'size-4', children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

function Solid({ className = 'size-4', children }: IconProps & { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      {children}
    </svg>
  )
}

// Optically centred: the triangle sits halfway between its box centre and its centroid.
export const PlayIcon = (p: IconProps) => (
  <Solid {...p}>
    <path d="M6.5 5.2v13.6a1 1 0 0 0 1.53.85l10.9-6.8a1 1 0 0 0 0-1.7L8.03 4.35A1 1 0 0 0 6.5 5.2z" />
  </Solid>
)

export const PauseIcon = (p: IconProps) => (
  <Solid {...p}>
    <rect x="6" y="4" width="4.5" height="16" rx="1" />
    <rect x="13.5" y="4" width="4.5" height="16" rx="1" />
  </Solid>
)

export const NextIcon = (p: IconProps) => (
  <Solid {...p}>
    <path d="M5 5.2v13.6a1 1 0 0 0 1.6.8l9-6.8a1 1 0 0 0 0-1.6l-9-6.8A1 1 0 0 0 5 5.2z" />
    <rect x="17" y="4" width="2.5" height="16" rx="1" />
  </Solid>
)

export const PreviousIcon = (p: IconProps) => (
  <Solid {...p}>
    <path d="M19 5.2v13.6a1 1 0 0 1-1.6.8l-9-6.8a1 1 0 0 1 0-1.6l9-6.8a1 1 0 0 1 1.6.8z" />
    <rect x="4.5" y="4" width="2.5" height="16" rx="1" />
  </Solid>
)

export const ShuffleIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M3 17.5h2.2c2.3 0 3.6-1.1 4.9-3.3l3.8-6.4c1.3-2.2 2.6-3.3 4.9-3.3H21" />
    <path d="m18.2 1.8 2.8 2.7-2.8 2.7" />
    <path d="M3 6.5h2.2c1.9 0 3.1.8 4.2 2.4M13.9 15.1c1.1 1.6 2.3 2.4 4.2 2.4H21" />
    <path d="m18.2 14.8 2.8 2.7-2.8 2.7" />
  </Stroke>
)

export const RepeatIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M4 12.5V10a3 3 0 0 1 3-3h13" />
    <path d="m17.2 4.3 2.8 2.7-2.8 2.7" />
    <path d="M20 11.5V14a3 3 0 0 1-3 3H4" />
    <path d="m6.8 19.7-2.8-2.7 2.8-2.7" />
  </Stroke>
)

export const HomeIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
  </Stroke>
)

export const SearchIcon = (p: IconProps) => (
  <Stroke {...p}>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="m20 20-4.8-4.8" />
  </Stroke>
)

export const LibraryIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M4 3v18M9 3v18M14 4l6 16.5" />
  </Stroke>
)

export const ChevronLeftIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="m15 5-7 7 7 7" />
  </Stroke>
)

export const MoreIcon = (p: IconProps) => (
  <Solid {...p}>
    <circle cx="5" cy="12" r="2" />
    <circle cx="12" cy="12" r="2" />
    <circle cx="19" cy="12" r="2" />
  </Solid>
)

export const MailIcon = (p: IconProps) => (
  <Stroke {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="m3.5 7 8.5 6 8.5-6" />
  </Stroke>
)

export const ArrowUpRightIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M7 17 17 7M8.5 7H17v8.5" />
  </Stroke>
)

export const DownloadIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 20h14" />
  </Stroke>
)

export const CopyIcon = (p: IconProps) => (
  <Stroke {...p}>
    <rect x="8" y="8" width="12" height="12" rx="2" />
    <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
  </Stroke>
)

export const TrophyIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M8 21h8M12 16.5V21M7 4h10v4.5a5 5 0 0 1-10 0V4zM17 5.5h2.5v1.5a3.5 3.5 0 0 1-3.2 3.5M7 5.5H4.5V7a3.5 3.5 0 0 0 3.2 3.5" />
  </Stroke>
)

export const LockIcon = (p: IconProps) => (
  <Stroke {...p}>
    <rect x="5" y="11" width="14" height="10" rx="2.5" />
    <path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
  </Stroke>
)

export const SendIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5 21 3z" />
  </Stroke>
)

export const ClockIcon = (p: IconProps) => (
  <Stroke {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </Stroke>
)

export const HeadphonesIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M4 15v-3a8 8 0 0 1 16 0v3" />
    <rect x="3" y="14" width="4.5" height="7" rx="1.8" />
    <rect x="16.5" y="14" width="4.5" height="7" rx="1.8" />
  </Stroke>
)

export const CloseIcon = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Stroke>
)
