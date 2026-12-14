import { useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { projects, site, type Project } from '../data/portfolio'
import { Reveal, Section } from './ui'
import ProjectLinks from './ProjectLinks'
import ProjectModal from './ProjectModal'

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <article className="card card-hover group flex h-full flex-col overflow-hidden">
      <div className="overflow-hidden border-b border-line dark:border-night-line">
        <img
          src={project.image}
          alt={project.imageAlt}
          width={1200}
          height={750}
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
        />
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <p className="muted font-display text-sm font-semibold">{project.year}</p>
        <h3 className="mt-1 text-3xl font-bold">{project.title}</h3>
        <p className="mt-3 text-[0.95rem] leading-relaxed">
          <span className="muted">{project.problem}</span>
          <ArrowRight className="mx-1.5 inline size-4 text-amber-600 dark:text-amber-brand" aria-label="solved with" />
          <span className="font-medium">{project.solution}.</span>
        </p>
        <ul className="mt-5 space-y-2">
          {project.highlights.map((h) => (
            <li key={h} className="muted flex gap-2.5 leading-relaxed">
              <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-emerald-brand" />
              {h}
            </li>
          ))}
        </ul>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
          {project.tags.map((t) => (
            <li key={t} className="rounded-md bg-emerald-brand/10 px-2.5 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-300">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
          <ProjectLinks project={project} />
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold accent-text hover:underline"
          >
            Read case study <ArrowUpRight className="size-4" aria-hidden />
            <span className="sr-only">: {project.title}</span>
          </button>
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null)
  return (
    <Section id="projects" number="05" label="Selected work" title="Things I've built and shipped.">
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 2) * 0.08} className="h-full">
            <ProjectCard project={p} onOpen={() => setActive(p)} />
          </Reveal>
        ))}
      </div>
      <p className="mt-12 text-center">
        <a
          href={site.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-display text-lg font-semibold accent-text hover:underline"
        >
          More experiments and practice projects on GitHub <ArrowRight className="size-5" aria-hidden />
        </a>
      </p>
      <ProjectModal project={active} onClose={() => setActive(null)} />
    </Section>
  )
}
