import { useLang } from '../../lib/i18n'
import type { Route } from '../../lib/router'
import { useViewMeta } from '../../lib/view'
import Library from '../Library'
import Logo from '../Logo'

// Mobile only: the sidebar's library as a page.
export default function LibraryView({ route }: { route: Route }) {
  const { t } = useLang()
  useViewMeta('#2a2a2a', t.ui.library)
  return (
    <div className="px-3 pb-6 pt-20">
      <h1 className="mb-4 flex items-center gap-3 px-2 text-2xl font-extrabold">
        <Logo />
        {t.ui.library}
      </h1>
      <Library route={route} />
    </div>
  )
}
