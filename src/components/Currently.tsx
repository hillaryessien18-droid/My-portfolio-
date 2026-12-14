import { Sparkles } from 'lucide-react'
import { currently, marquee } from '../data/portfolio'

export default function Currently() {
  const [label, ...rest] = currently.split(':')
  const items = [...marquee, ...marquee]
  return (
    <div className="border-y border-line bg-card dark:border-night-line dark:bg-night-card">
      <div className="container-x flex items-start gap-3 py-5 text-base sm:items-center">
        <Sparkles className="mt-0.5 size-5 shrink-0 text-amber-brand sm:mt-0" aria-hidden />
        <p>
          <strong className="font-semibold">{label}:</strong>
          <span className="muted">{rest.join(':')}</span>
        </p>
      </div>
      <div className="relative overflow-hidden bg-emerald-brand py-4 text-white" aria-label="Key skills">
        <ul className="flex w-max animate-marquee gap-10 pr-10 font-display text-lg font-semibold whitespace-nowrap sm:text-xl">
          {items.map((word, i) => (
            <li key={i} aria-hidden={i >= marquee.length} className="flex items-center gap-10">
              {word}
              <span aria-hidden className="text-amber-brand">
                ✦
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
