import { about } from '../data/portfolio'
import { Reveal, Section } from './ui'

export default function About() {
  return (
    <Section id="about" number="01" label="About" title={about.headline}>
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="space-y-6 text-lg leading-relaxed">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 20)} className="muted">
              {p}
            </p>
          ))}
        </Reveal>
        <Reveal delay={0.1}>
          <dl className="card divide-y divide-line p-2 dark:divide-night-line">
            {about.facts.map((f) => (
              <div key={f.label} className="grid grid-cols-[7.5rem_1fr] gap-3 px-4 py-3.5">
                <dt className="text-sm font-semibold tracking-wide uppercase accent-text">{f.label}</dt>
                <dd className="text-[0.95rem]">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <h3 className="mt-20 mb-8 text-2xl font-bold sm:text-3xl">What I bring</h3>
      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {about.bring.map((b, i) => (
          <li key={b.title}>
            <Reveal delay={i * 0.06} className="card card-hover h-full p-6">
              <span className="font-display text-sm font-bold text-amber-600 dark:text-amber-brand">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h4 className="mt-4 font-display text-xl font-semibold">{b.title}</h4>
              <p className="muted mt-2 leading-relaxed">{b.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
