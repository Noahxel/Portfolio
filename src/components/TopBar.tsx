import { cvUrl } from '../content'
import { useLang } from '../lib/i18n'
import { goBack, type Route } from '../lib/router'
import { useView } from '../lib/view'
import { ChevronLeftIcon, DownloadIcon } from './Icons'
import { ListeningButton } from './PlayerBar'
import { PlayButton } from './ui'

// Sticky bar over the page. Once the header has scrolled away it takes the page's colour and title.
export default function TopBar({ scrolled, route }: { scrolled: boolean; route: Route }) {
  const { t, lang } = useLang()
  const view = useView()

  return (
    <div
      className="sticky top-0 z-30 -mb-16 flex h-16 items-center justify-between gap-4 px-4 transition-colors duration-300 @xl:px-6"
      style={{ background: scrolled ? `color-mix(in oklab, ${view.colour} 50%, #121212)` : 'transparent' }}
    >
      <div className="flex min-w-0 items-center gap-3">
        {/* One clear way back, only where there is somewhere to go back to. */}
        {route.name !== 'home' && (
          <button
            type="button"
            onClick={goBack}
            aria-label={t.ui.back}
            title={t.ui.back}
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-black/60 text-fg transition-[transform,background-color] hover:scale-110 hover:bg-black/90 active:scale-95"
          >
            <ChevronLeftIcon className="size-5" />
          </button>
        )}
        <div
          className={`flex min-w-0 items-center gap-3 transition-opacity duration-300 ${scrolled ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
          aria-hidden={!scrolled}
        >
          {view.item && <PlayButton item={view.item} label={view.title} size="md" className="!size-10" />}
          <span className="truncate text-xl font-extrabold tracking-[-0.01em]">{view.title}</span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        {/* On mobile the player bar is hidden, so the listening button lives up here. */}
        <span className="lg:hidden">
          <ListeningButton compact />
        </span>
        <LangSwitch />
        <a href={cvUrl(lang)} target="_blank" rel="noopener" className="pill bg-fg text-black">
          <DownloadIcon className="size-4" />
          <span className="hidden @xl:inline">{t.ui.cv}</span>
          <span className="@xl:hidden">CV</span>
        </a>
      </div>
    </div>
  )
}

// One button: a click anywhere on it switches to the other language.
function LangSwitch() {
  const { t, lang, setLang } = useLang()
  const other = lang === 'fr' ? 'en' : 'fr'
  return (
    <button
      type="button"
      onClick={() => setLang(other)}
      aria-label={`${t.ui.language}${lang === 'fr' ? ' : ' : ': '}${lang.toUpperCase()} → ${other.toUpperCase()}`}
      title={other === 'en' ? 'Switch to English' : 'Passer en français'}
      className="group flex items-center rounded-full bg-black/60 p-1 text-xs font-bold transition-[transform,background-color] hover:scale-105 hover:bg-black/90"
    >
      {(['fr', 'en'] as const).map((code) => (
        <span
          key={code}
          className={`rounded-full px-2.5 py-1 uppercase transition-colors ${
            lang === code ? 'bg-fg text-black' : 'text-muted group-hover:text-fg'
          }`}
        >
          {code}
        </span>
      ))}
    </button>
  )
}
