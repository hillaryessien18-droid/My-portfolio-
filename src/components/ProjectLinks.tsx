import { ExternalLink } from 'lucide-react'
import type { Project } from '../data/portfolio'
import { GitHubIcon } from './ui'

export default function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {project.liveUrl ? (
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
          Live demo <ExternalLink className="size-4" aria-hidden />
          <span className="sr-only">for {project.title} (opens in a new tab)</span>
        </a>
      ) : (
        <span className="chip border-amber-brand/50 bg-amber-brand/10 font-medium">Demo coming soon</span>
      )}
      <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
        <GitHubIcon className="size-4" aria-hidden /> Code
        <span className="sr-only">for {project.title} on GitHub (opens in a new tab)</span>
      </a>
    </div>
  )
}

