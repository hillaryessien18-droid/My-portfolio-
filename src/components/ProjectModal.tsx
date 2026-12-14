import { useEffect, useRef } from 'react'
import { X, FileCode2 } from 'lucide-react'
import type { Project } from '../data/portfolio'
import ProjectLinks from './ProjectLinks'

/** Accessible case-study dialog built on the native <dialog> element (focus trap + Esc for free). */
export default function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (project && !dialog.open) {
      dialog.showModal()
      document.body.style.overflow = 'hidden'
    } else if (!project && dialog.open) {
      dialog.close()
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [project])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="case-study-title"
      className="m-auto max-h-[92vh] w-[calc(100%-1.5rem)] max-w-3xl overflow-y-auto rounded-3xl border border-line bg-paper p-0 text-ink shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm dark:border-night-line dark:bg-night dark:text-zinc-100"
    >
      {project && (
        <div className="p-6 sm:p-10">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-display text-sm font-semibold tracking-widest uppercase accent-text">
                Case study · {project.year}
              </p>
              <h2 id="case-study-title" className="mt-2 text-4xl font-bold">
                {project.title}
              </h2>
              <p className="muted mt-2 text-lg">{project.summary}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="grid size-11 shrink-0 place-items-center rounded-full border border-line bg-card dark:border-night-line dark:bg-night-card"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>

          <div className="mt-6">
            <ProjectLinks project={project} />
            {project.apiDocsUrl && (
              <a
                href={project.apiDocsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold accent-text hover:underline"
              >
                <FileCode2 className="size-4" aria-hidden /> API docs (OpenAPI)
              </a>
            )}
          </div>

          <div className="mt-10 space-y-10">
            <section>
              <h3 className="text-xl font-semibold">Problem</h3>
              <p className="muted mt-2 leading-relaxed">{project.caseStudy.problem}</p>
            </section>
            <section>
              <h3 className="text-xl font-semibold">What I built</h3>
              <ul className="mt-3 space-y-2">
                {project.caseStudy.built.map((b) => (
                  <li key={b} className="muted flex gap-2.5 leading-relaxed">
                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-emerald-brand" />
                    {b}
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h3 className="text-xl font-semibold">Technical challenges &amp; how I solved them</h3>
              <div className="mt-3 space-y-3">
                {project.caseStudy.challenges.map((c) => (
                  <div key={c.challenge} className="card p-5">
                    <p className="font-medium">{c.challenge}</p>
                    <p className="muted mt-1.5 leading-relaxed">{c.solution}</p>
                  </div>
                ))}
              </div>
            </section>
            <section>
              <h3 className="text-xl font-semibold">Results / what I learned</h3>
              <ul className="mt-3 space-y-2">
                {project.caseStudy.results.map((r) => (
                  <li key={r} className="muted flex gap-2.5 leading-relaxed">
                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-amber-brand" />
                    {r}
                  </li>
                ))}
              </ul>
            </section>
            <ul className="flex flex-wrap gap-2" aria-label="Technologies">
              {project.tags.map((t) => (
                <li key={t} className="chip text-xs font-semibold">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </dialog>
  )
}
