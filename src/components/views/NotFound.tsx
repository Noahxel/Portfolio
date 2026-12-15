import { useLang } from '../../lib/i18n'
import { to } from '../../lib/router'

export default function NotFound() {
  const { t } = useLang()
  return (
    <div className="px-6 pt-28 text-center">
      <a href={to.home} className="pill bg-fg text-black">
        {t.ui.home}
      </a>
    </div>
  )
}
