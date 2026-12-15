import { links } from '../content'
import { useLang } from '../lib/i18n'

export default function SiteFooter() {
  const { t } = useLang()
  const items = [
    { href: links.linkedin, label: 'LinkedIn' },
    { href: links.github, label: 'GitHub' },
    { href: links.malt, label: 'Malt' },
    { href: `mailto:${links.email}`, label: links.email },
    { href: links.repo, label: t.footer.source },
  ]
  return (
    <footer className="mx-6 mt-16 border-t border-line pb-10 pt-8 text-sm text-muted">
      <ul className="flex flex-wrap gap-x-6 gap-y-2">
        {items.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              target={item.href.startsWith('mailto:') ? undefined : '_blank'}
              rel="noopener noreferrer"
              className="hover:text-fg hover:underline"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-subtle">{t.footer.rights}</p>
    </footer>
  )
}
