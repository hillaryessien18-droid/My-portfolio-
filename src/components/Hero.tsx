import { ArrowDown, Download } from 'lucide-react'
import { m } from 'framer-motion'
import { hero, site } from '../data/portfolio'
import { GitHubIcon } from './ui'

function Headline() {
  const [before, after] = hero.headline.split(hero.highlight)
  return (
    <h1 className="text-[2.6rem] leading-[1.02] font-bold sm:text-6xl lg:text-7xl">
      {before}
      <span className="relative whitespace-nowrap">
        <span className="relative z-10 accent-text">{hero.highlight}</span>
        <span aria-hidden className="absolute inset-x-0 bottom-1 -z-0 h-3 rounded bg-amber-brand/35 sm:h-4" />
      </span>
      {after}
    </h1>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] size-[36rem] rounded-full bg-emerald-brand/10 blur-3xl dark:bg-emerald-500/10"
      />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.35fr_1fr]">
        <m.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="chip mb-6 gap-2 font-medium">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
            </span>
            {hero.badge}
          </p>
          <Headline />
          <p className="muted mt-6 max-w-2xl text-lg leading-relaxed">{hero.intro}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              View my work <ArrowDown className="size-4" aria-hidden />
            </a>
            <a href={site.cvUrl} className="btn-ghost" download>
              <Download className="size-4" aria-hidden /> Download CV
            </a>
            <a href={site.github} className="btn-ghost" target="_blank" rel="noopener noreferrer">
              <GitHubIcon className="size-4" aria-hidden /> GitHub
            </a>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-8 sm:grid-cols-4 dark:border-night-line">
            {hero.stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block font-display text-3xl font-bold sm:text-4xl">{s.value}</span>
                  <span className="muted mt-1 block text-sm">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </m.div>

        <m.div
          className="relative mx-auto w-full max-w-sm lg:max-w-none"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            aria-hidden
            className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-emerald-brand/40 via-emerald-400/10 to-amber-brand/40 blur-2xl"
          />
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-card p-2 shadow-2xl dark:border-night-line dark:bg-night-card">
            <img
              src={hero.photo}
              alt={hero.photoAlt}
              width={640}
              height={760}
              fetchPriority="high"
              decoding="async"
              className="aspect-[16/19] w-full rounded-[1.6rem] object-cover"
            />
          </div>
        </m.div>
      </div>
    </section>
  )
}
