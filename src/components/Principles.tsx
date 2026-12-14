import { principles } from '../data/portfolio'
import { Reveal, Section } from './ui'

export default function Principles() {
  return (
    <Section id="principles" number="06" label="Principles" title="What I hold myself to.">
      <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 dark:border-night-line dark:bg-night-line">
        {principles.map((p, i) => (
          <li key={p.title} className="bg-paper dark:bg-night">
            <Reveal delay={i * 0.05} className="h-full p-8 sm:p-10">
              <span className="font-display text-sm font-bold text-amber-600 dark:text-amber-brand">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 text-2xl font-semibold sm:text-3xl">{p.title}</h3>
              <p className="muted mt-3 text-lg leading-relaxed">{p.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
