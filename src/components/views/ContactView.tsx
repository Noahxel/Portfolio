import { useState, type FormEvent } from 'react'
import emailjs from '@emailjs/browser'
import { ACCENT } from '../../art'
import { links } from '../../content'
import { useLang } from '../../lib/i18n'
import { useViewMeta } from '../../lib/view'
import { ArrowUpRightIcon, MailIcon, SendIcon } from '../Icons'
import { Wash } from '../ui'

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID ?? ''
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? ''
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? ''
const FORM_ENABLED = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY)
const COOLDOWN_MS = 5 * 60 * 1000
const LAST_SENT_KEY = 'lastEmailSendTime'
const HONEYPOT = 'hp_leave_empty'

type Status = 'idle' | 'sending' | 'success' | 'error' | 'cooldown'

function readLastSent() {
  try {
    return Number(localStorage.getItem(LAST_SENT_KEY) ?? 0)
  } catch {
    return 0
  }
}

function writeLastSent() {
  try {
    localStorage.setItem(LAST_SENT_KEY, String(Date.now()))
  } catch {
    // Without storage the cooldown only lasts for this page view.
  }
}

const inputClass =
  'w-full rounded-md bg-raised px-4 py-3 text-[15px] text-fg placeholder:text-subtle ring-1 ring-line transition-shadow hover:ring-subtle focus:outline-none focus:ring-2 focus:ring-fg'

export default function ContactView() {
  const { t } = useLang()
  const [status, setStatus] = useState<Status>('idle')
  const form = t.contact.form
  useViewMeta(ACCENT, t.contact.title)

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formEl = event.currentTarget
    const data = new FormData(formEl)
    // Honeypot: only bots fill it. Its name must not look like a real field ("company" did, and browsers
    // autofilled it for real visitors, whose message then silently went nowhere).
    if (data.get(HONEYPOT)) return

    if (Date.now() - readLastSent() < COOLDOWN_MS) {
      setStatus('cooldown')
      return
    }

    setStatus('sending')
    try {
      // Same parameter names as the existing EmailJS template.
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: String(data.get('name') ?? ''),
          from_email: String(data.get('email') ?? ''),
          message: String(data.get('message') ?? ''),
          time: new Date().toLocaleString(),
        },
        { publicKey: PUBLIC_KEY },
      )
      writeLastSent()
      formEl.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const feedback =
    status === 'success' ? form.success : status === 'error' ? form.error : status === 'cooldown' ? form.cooldown : ''

  return (
    <>
      <header
        className="px-6 pb-8 pt-24 @xl:pt-28"
        style={{ background: `linear-gradient(to bottom, ${ACCENT}, color-mix(in oklab, ${ACCENT} 40%, #121212))` }}
      >
        <p className="text-sm font-semibold">{t.contact.label}</p>
        <h1 className="mt-2 text-[clamp(2.75rem,7vw,5.5rem)] font-black leading-[0.95] tracking-[-0.04em]">
          {t.contact.title}
        </h1>
      </header>
      <Wash colour={ACCENT}>
        <div className={`grid gap-10 px-6 pt-8 ${FORM_ENABLED ? '@4xl:grid-cols-[1fr_1.1fr] @4xl:gap-14' : ''}`}>
          <div>
            <p className="max-w-xl text-lg leading-8 text-fg/85">{t.contact.text}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={`mailto:${links.email}`}
                className="pill bg-accent px-6 py-3 text-[15px] text-black hover:bg-accent-hi"
              >
                <MailIcon className="size-4" />
                {t.contact.emailLabel}
              </a>
              <a
                href={links.malt}
                target="_blank"
                rel="noopener noreferrer"
                className="pill border border-subtle px-6 py-3 text-[15px] text-fg hover:border-fg"
              >
                {t.contact.maltLabel}
                <ArrowUpRightIcon className="size-4" />
              </a>
            </div>
            <p className="mt-6 text-sm text-muted">{links.email}</p>
          </div>

          {FORM_ENABLED && (
            <form onSubmit={onSubmit} className="relative max-w-2xl space-y-4">
              <div className="grid gap-4 @xl:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold">{form.name}</span>
                  <input name="name" type="text" required autoComplete="name" maxLength={120} className={inputClass} />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold">{form.email}</span>
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    maxLength={200}
                    className={inputClass}
                  />
                </label>
              </div>
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold">{form.message}</span>
                <textarea
                  name="message"
                  required
                  rows={6}
                  maxLength={5000}
                  placeholder={form.placeholder}
                  className={`${inputClass} resize-y`}
                />
              </label>
              <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
                <input name={HONEYPOT} type="text" tabIndex={-1} autoComplete="off" />
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="pill bg-fg px-4 py-2 text-sm text-black disabled:opacity-60"
                >
                  <SendIcon className="size-3.5" />
                  {status === 'sending' ? form.sending : form.submit}
                </button>
                <p
                  aria-live="polite"
                  className={`text-sm font-semibold ${status === 'error' ? 'text-[#ff8a80]' : status === 'success' ? 'text-fg' : 'text-muted'}`}
                >
                  {feedback}
                </p>
              </div>
            </form>
          )}
        </div>
      </Wash>
    </>
  )
}
