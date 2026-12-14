import type { ReactNode } from 'react'
import { m } from 'framer-motion'

/** Fade/slide-in on scroll. Motion is disabled automatically for reduced-motion users. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  )
}

export function Section({
  id,
  number,
  label,
  title,
  children,
  className = '',
}: {
  id: string
  number: string
  label: string
  title?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`py-20 sm:py-28 ${className}`}>
      <div className="container-x">
        <Reveal>
          <p className="mb-4 flex items-center gap-3 font-display text-sm font-semibold tracking-widest uppercase">
            <span className="accent-text">{number}</span>
            <span aria-hidden className="h-px w-10 bg-amber-brand" />
            <span className="muted">{label}</span>
          </p>
          <h2
            id={`${id}-title`}
            className="max-w-3xl text-4xl leading-[1.05] font-bold sm:text-5xl lg:text-6xl"
          >
            {title ?? label}
          </h2>
        </Reveal>
        <div className="mt-12 sm:mt-16">{children}</div>
      </div>
    </section>
  )
}

/** Brand-neutral icons for GitHub / LinkedIn / WhatsApp (lucide-react no longer ships brand logos). */
export { Code2 as GitHubIcon, Briefcase as LinkedInIcon, MessageCircle as WhatsAppIcon } from 'lucide-react'
