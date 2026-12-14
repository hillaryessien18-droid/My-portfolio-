import { journey } from '../data/portfolio'
import { Reveal, Section } from './ui'

export default function Journey() {
  return (
    <Section id="journey" number="02" label="Journey" title="The road so far.">
      <ol className="relative ml-2 border-l-2 border-line dark:border-night-line">
        {journey.map((item, i) => (
          <li key={item.title} className="relative pb-12 pl-8 last:pb-0 sm:pl-12">
            <span
              aria-hidden
              className={`absolute top-1.5 -left-[9px] size-4 rounded-full border-4 border-paper dark:border-night ${
                i === 0 ? 'bg-amber-brand' : 'bg-emerald-brand'
              }`}
            />
            <Reveal delay={i * 0.04}>
              <p className="font-display text-sm font-semibold tracking-wide accent-text">{item.period}</p>
              <h3 className="mt-1 text-xl font-semibold sm:text-2xl">{item.title}</h3>
              {item.org && <p className="mt-0.5 font-medium">{item.org}</p>}
              <p className="muted mt-2 max-w-2xl leading-relaxed">{item.description}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
