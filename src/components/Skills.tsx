import { skills } from '../data/portfolio'
import { Reveal, Section } from './ui'

export default function Skills() {
  return (
    <Section id="skills" number="04" label="Skills" title="The tools I use to ship.">
      <div className="grid gap-x-10 gap-y-10 md:grid-cols-2">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={(i % 2) * 0.06}>
            <h3 className="mb-4 font-display text-sm font-semibold tracking-widest uppercase accent-text">
              {g.group}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
