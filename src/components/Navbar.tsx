import { useEffect, useRef, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { nav, site } from '../data/portfolio'
import { useTheme } from '../hooks/useTheme'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { theme, toggle } = useTheme()
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const ThemeIcon = theme === 'dark' ? Sun : Moon

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'border-b border-line/70 bg-paper/75 backdrop-blur-xl dark:border-night-line/70 dark:bg-night/75'
          : 'border-b border-transparent'
      }`}
    >
      <nav aria-label="Main" className="container-x flex h-16 items-center justify-between gap-4">
        <a href="#top" className="font-display text-lg font-bold tracking-tight">
          {site.name}
          <span className="text-amber-brand">.</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {nav.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-3 py-2 text-sm font-medium text-muted transition hover:text-ink dark:text-night-muted dark:hover:text-white"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="grid size-11 place-items-center rounded-full border border-line bg-card transition hover:border-emerald-brand dark:border-night-line dark:bg-night-card"
          >
            <ThemeIcon className="size-5" aria-hidden />
          </button>
          <a href="#contact" className="btn-primary hidden sm:inline-flex">
            Hire me
          </a>
          <button
            ref={menuButton}
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line bg-card md:hidden dark:border-night-line dark:bg-night-card"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="container-x pb-6 md:hidden">
          <ul className="flex flex-col gap-1">
            {nav.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-3 font-display text-2xl font-semibold"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" onClick={() => setOpen(false)} className="btn-primary mt-4 w-full">
            Hire me
          </a>
        </div>
      )}
    </header>
  )
}
