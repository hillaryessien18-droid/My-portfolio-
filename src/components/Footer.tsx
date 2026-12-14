import { ArrowUp, Mail } from 'lucide-react'
import { closing, isSet, site } from '../data/portfolio'
import { GitHubIcon, LinkedInIcon, Reveal, WhatsAppIcon } from './ui'

export default function Footer() {
  const socials = [
    { label: 'GitHub', href: site.github, Icon: GitHubIcon },
    { label: 'LinkedIn', href: site.linkedin, Icon: LinkedInIcon },
    { label: 'WhatsApp', href: site.whatsapp, Icon: WhatsAppIcon },
    { label: 'Email', href: `mailto:${site.email}`, Icon: Mail },
  ].filter((s) => isSet(s.href))

  return (
    <footer>
      <section aria-labelledby="cta-title" className="bg-emerald-brand py-20 text-white sm:py-28">
        <Reveal className="container-x text-center">
          <h2 id="cta-title" className="mx-auto max-w-4xl text-4xl leading-tight font-bold sm:text-6xl">
            {closing.headline} <span className="text-amber-300">{closing.accent}</span>
          </h2>
          <a
            href="#contact"
            className="btn mt-10 bg-white text-emerald-900 shadow-lg hover:-translate-y-0.5 hover:bg-amber-100"
          >
            Hire me
          </a>
        </Reveal>
      </section>
      <div className="container-x flex flex-col items-center justify-between gap-6 py-8 sm:flex-row">
        <p className="muted text-sm">
          © {site.year} {site.name}
        </p>
        <ul className="flex items-center gap-2">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="grid size-11 place-items-center rounded-full border border-line transition hover:border-emerald-brand hover:text-emerald-brand dark:border-night-line"
              >
                <Icon className="size-5" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
        <a href="#top" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold accent-text hover:underline">
          Back to top <ArrowUp className="size-4" aria-hidden />
        </a>
      </div>
    </footer>
  )
}
