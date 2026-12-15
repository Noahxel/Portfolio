import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { useLang } from '../lib/i18n'
import { to, type Route } from '../lib/router'
import { HomeIcon, LibraryIcon, SearchIcon } from './Icons'
import Library from './Library'
import Logo from './Logo'

const MIN = 280
const MAX = 520
const DEFAULT = 304
const COLLAPSED = 84
// Dragged narrower than this, the sidebar folds into a column of icons.
const SNAP = 200
const KEY = 'sidebarWidth'

function readWidth() {
  try {
    const saved = Number(localStorage.getItem(KEY))
    return saved === COLLAPSED || (saved >= MIN && saved <= MAX) ? saved : DEFAULT
  } catch {
    return DEFAULT
  }
}

function saveWidth(width: number) {
  try {
    localStorage.setItem(KEY, String(width))
  } catch {
    // The width simply won't be remembered.
  }
}

const settle = (raw: number) => (raw < SNAP ? COLLAPSED : Math.min(MAX, Math.max(MIN, raw)))

// Desktop sidebar. Its right edge can be dragged, like on the desktop player.
export default function Sidebar({ route }: { route: Route }) {
  const { t } = useLang()
  const [width, setWidth] = useState(readWidth)
  const drag = useRef<{ x: number; width: number } | null>(null)
  const compact = width === COLLAPSED

  const apply = (next: number) => {
    setWidth(next)
    saveWidth(next)
  }
  const toggle = () => apply(compact ? DEFAULT : COLLAPSED)

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { x: e.clientX, width }
    document.body.style.userSelect = 'none'
  }
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current) setWidth(settle(drag.current.width + e.clientX - drag.current.x))
  }
  const onPointerUp = () => {
    if (!drag.current) return
    drag.current = null
    document.body.style.userSelect = ''
    saveWidth(width)
  }
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') apply(settle(compact ? COLLAPSED : width - 24))
    if (e.key === 'ArrowRight') apply(compact ? MIN : settle(width + 24))
    if (e.key === 'Enter') toggle()
  }

  const nav = [
    { href: to.home, label: t.ui.home, icon: HomeIcon, active: route.name === 'home' },
    { href: to.search(), label: t.ui.search, icon: SearchIcon, active: route.name === 'search' },
  ]

  return (
    <aside className="relative hidden shrink-0 flex-col gap-2 lg:flex" style={{ width }}>
      <nav aria-label={t.ui.menu} className={`rounded-lg bg-pane py-4 ${compact ? 'px-2' : 'px-3'}`}>
        <a
          href={to.home}
          title={compact ? 'Noah Le Veve' : undefined}
          className={`mb-3 flex items-center gap-3 text-lg font-extrabold tracking-[-0.01em] ${compact ? 'justify-center' : 'px-3'}`}
        >
          <Logo />
          <span className={compact ? 'sr-only' : ''}>Noah Le Veve</span>
        </a>
        <ul>
          {nav.map(({ href, label, icon: Icon, active }) => (
            <li key={href}>
              <a
                href={href}
                title={compact ? label : undefined}
                aria-current={active ? 'page' : undefined}
                className={`flex items-center gap-4 rounded-md py-2.5 font-bold transition-colors ${compact ? 'justify-center' : 'px-3'} ${
                  active ? 'text-fg' : 'text-muted hover:text-fg'
                }`}
              >
                <Icon className="size-6" />
                <span className={compact ? 'sr-only' : ''}>{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section aria-label={t.ui.library} className="flex min-h-0 flex-1 flex-col rounded-lg bg-pane px-2 pt-3">
        <h2 className="mb-3">
          <button
            type="button"
            onClick={toggle}
            aria-expanded={!compact}
            title={t.ui.library}
            className={`flex w-full items-center gap-3 rounded-md py-1 font-bold text-muted transition-colors hover:text-fg ${
              compact ? 'justify-center' : 'px-3'
            }`}
          >
            <LibraryIcon className="size-6" />
            <span className={compact ? 'sr-only' : ''}>{t.ui.library}</span>
          </button>
        </h2>
        <Library route={route} compact={compact} />
      </section>

      <div
        role="separator"
        aria-orientation="vertical"
        aria-label={t.ui.resize}
        aria-valuemin={COLLAPSED}
        aria-valuemax={MAX}
        aria-valuenow={width}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onDoubleClick={toggle}
        onKeyDown={onKeyDown}
        className="group/handle absolute -right-2 top-0 z-20 flex h-full w-2 cursor-col-resize touch-none justify-center outline-none"
      >
        <span className="h-full w-px bg-transparent transition-colors group-hover/handle:bg-subtle group-focus-visible/handle:bg-fg" />
      </div>
    </aside>
  )
}
