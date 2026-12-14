import { useState, type FormEvent } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { Check, Copy, Download, LoaderCircle, Mail, Send } from 'lucide-react'
import { contact, isSet, site } from '../data/portfolio'
import { GitHubIcon, LinkedInIcon, Reveal, Section, WhatsAppIcon } from './ui'

type Status = 'idle' | 'sending' | 'success' | 'error'
type Errors = Partial<Record<'name' | 'email' | 'message', string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(data: FormData): Errors {
  const errors: Errors = {}
  const name = String(data.get('name') ?? '').trim()
  const email = String(data.get('email') ?? '').trim()
  const message = String(data.get('message') ?? '').trim()
  if (name.length < 2) errors.name = 'Please enter your name.'
  if (!EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address.'
  if (message.length < 10) errors.message = 'Please write a message of at least 10 characters.'
  return errors
}

function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Errors>({})

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const found = validate(data)
    setErrors(found)
    if (Object.keys(found).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)?.focus()
      return
    }
    if (!isSet(site.formspreeId)) {
      setStatus('error')
      return
    }
    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${site.formspreeId}`, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const field =
    'mt-1.5 w-full rounded-xl border border-line bg-paper px-4 py-3 text-base outline-none transition focus:border-emerald-brand focus:ring-2 focus:ring-emerald-brand/30 dark:border-night-line dark:bg-night aria-[invalid=true]:border-red-600'

  return (
    <form onSubmit={onSubmit} noValidate className="card space-y-5 p-6 sm:p-8">
      {(['name', 'email'] as const).map((n) => (
        <div key={n}>
          <label htmlFor={n} className="text-sm font-semibold capitalize">
            {n}
          </label>
          <input
            id={n}
            name={n}
            type={n === 'email' ? 'email' : 'text'}
            autoComplete={n}
            className={field}
            aria-invalid={!!errors[n]}
            aria-describedby={errors[n] ? `${n}-error` : undefined}
          />
          {errors[n] && (
            <p id={`${n}-error`} className="mt-1.5 text-sm text-red-700 dark:text-red-400">
              {errors[n]}
            </p>
          )}
        </div>
      ))}
      <div>
        <label htmlFor="message" className="text-sm font-semibold">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          className={field}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        {errors.message && (
          <p id="message-error" className="mt-1.5 text-sm text-red-700 dark:text-red-400">
            {errors.message}
          </p>
        )}
      </div>
      <button type="submit" disabled={status === 'sending'} className="btn-primary w-full disabled:opacity-70">
        {status === 'sending' ? (
          <>
            <LoaderCircle className="size-4 animate-spin" aria-hidden /> Sending…
          </>
        ) : (
          <>
            Send message <Send className="size-4" aria-hidden />
          </>
        )}
      </button>
      <div role="status" aria-live="polite">
        {status === 'success' && (
          <p className="rounded-xl bg-emerald-brand/10 px-4 py-3 text-sm font-medium text-emerald-800 dark:text-emerald-300">
            Thanks! Your message has been sent. I'll reply within 24 hours.
          </p>
        )}
        {status === 'error' && (
          <p className="rounded-xl bg-red-600/10 px-4 py-3 text-sm font-medium text-red-800 dark:text-red-300">
            Sorry, the message couldn't be sent. Please email me directly at {site.email}.
          </p>
        )}
      </div>
    </form>
  )
}

export default function Contact() {
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email)
    } catch {
      return
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }

  const socials = [
    { label: 'GitHub', href: site.github, Icon: GitHubIcon },
    { label: 'LinkedIn', href: site.linkedin, Icon: LinkedInIcon },
    { label: 'WhatsApp', href: site.whatsapp, Icon: WhatsAppIcon },
  ].filter((s) => isSet(s.href))

  return (
    <Section
      id="contact"
      number="07"
      label="Contact"
      title={contact.headline}
      className="bg-card dark:bg-night-card"
    >
      <div className="grid gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="muted max-w-xl text-lg leading-relaxed">{contact.line}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex min-h-11 items-center gap-2 font-display text-lg font-semibold break-all accent-text hover:underline sm:text-2xl"
            >
              <Mail className="size-6 shrink-0" aria-hidden />
              {site.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="btn-ghost relative !min-h-10 !px-4 !py-2"
              aria-label="Copy email address"
            >
              {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
              Copy
            </button>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {socials.map(({ label, href, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <Icon className="size-4" aria-hidden /> {label}
              </a>
            ))}
            <a href={site.cvUrl} download className="btn-ghost">
              <Download className="size-4" aria-hidden /> Download CV
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>

      <AnimatePresence>
        {copied && (
          <m.div
            role="status"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white shadow-xl dark:bg-white dark:text-ink"
          >
            Copied!
          </m.div>
        )}
      </AnimatePresence>
    </Section>
  )
}
