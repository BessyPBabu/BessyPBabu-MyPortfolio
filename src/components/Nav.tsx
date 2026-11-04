import { useEffect, useState } from 'react'
import { Download, Menu, Moon, Sun, X } from 'lucide-react'
import { nav, site } from '../data/content'

function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const toggle = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch {
      /* storage unavailable */
    }
  }
  return { dark, toggle }
}

const iconBtn = 'rounded-sm p-2.5 text-ink hover:bg-tint hover:text-accent-text'

export default function Nav() {
  const { dark, toggle } = useTheme()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const themeBtn = (
    <button type="button" onClick={toggle} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} className={iconBtn}>
      {dark ? <Sun size={19} aria-hidden /> : <Moon size={19} aria-hidden />}
    </button>
  )

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg">
      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between">
        <a href="#top" className="font-serif text-lg font-semibold tracking-tight">
          {site.name}
        </a>
        <div className="hidden items-center gap-6 lg:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="ulink text-sm text-muted">
              {n.label}
            </a>
          ))}
          <a href={site.resume} download className="btn-primary !py-2">
            <Download size={15} aria-hidden /> Resume
          </a>
          {themeBtn}
        </div>
        <div className="flex items-center gap-1 lg:hidden">
          {themeBtn}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className={iconBtn}
          >
            {open ? <X size={21} aria-hidden /> : <Menu size={21} aria-hidden />}
          </button>
        </div>
      </nav>
      {open && (
        <div id="mobile-menu" className="wrap border-t border-line pb-4 pt-2 lg:hidden">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block border-b border-line py-3 hover:text-accent-text">
              {n.label}
            </a>
          ))}
          <a href={site.resume} download className="btn-primary mt-4 w-full justify-center">
            <Download size={15} aria-hidden /> Resume
          </a>
        </div>
      )}
    </header>
  )
}
