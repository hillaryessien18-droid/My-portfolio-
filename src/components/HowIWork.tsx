import { workProcess } from '../data/portfolio'
import { Reveal, Section } from './ui'

export default function HowIWork() {
  return (
    <Section
      id="process"
      number="03"
      label="How I work"
      title="Simple process. Reliable results."
      className="bg-card dark:bg-night-card"
    >
      <ol className="grid gap-8 md:grid-cols-3">
        {workProcess.map((step, i) => (
          <li key={step.title}>
            <Reveal delay={i * 0.08} className="h-full border-t-2 border-emerald-brand pt-6">
              <span className="font-display text-6xl font-bold text-line dark:text-night-line">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-2 text-2xl font-semibold">{step.title}</h3>
              <p className="muted mt-3 leading-relaxed">{step.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
