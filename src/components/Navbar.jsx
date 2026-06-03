import { useEffect, useState } from 'react'
import { navLinks } from '../data'
import Icon from './Icon'

function Logo() {
  return (
    <a href="#home" className="flex items-center" aria-label="OwnSilent home">
      <img src="/logo.png" alt="OwnSilent" className="h-7 sm:h-9 w-auto" />
    </a>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Top utility bar */}
      <div className="hidden md:block bg-ink text-white/80 text-xs">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 h-9 flex items-center justify-between">
          <p className="tracking-wide">Worldwide shipping · OEM-grade precision · Authorized parts supplier</p>
          <div className="flex items-center gap-5">
            <span>Free fitting consultation</span>
            <span>·</span>
            <a href="#contact" className="hover:text-white transition">support@ownsilent.com</a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <header className={`sticky top-0 z-50 bg-white/85 glass border-b border-slate-100 transition-shadow ${scrolled ? 'shadow-soft' : ''}`}>
        <nav className="max-w-7xl mx-auto px-5 sm:px-6 h-[64px] sm:h-[72px] flex items-center justify-between gap-3">
          <Logo />

          <ul className="hidden lg:flex items-center gap-8 text-[15px] font-medium text-slate2">
            {navLinks.map((l) => (
              <li key={l.label}>
                <a className="nav-underline hover:text-ink transition" href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 sm:gap-3">
            <button className="hidden md:flex items-center gap-1.5 text-sm font-medium text-slate2 hover:text-ink transition">
              <Icon name="globe" className="w-4 h-4" strokeWidth={2} /> HK / USD
            </button>
            <a href="#" className="hidden sm:inline-block text-sm font-semibold text-ink hover:text-brand-600 transition px-3 py-2">Login</a>
            <a href="#" className="btn-sheen inline-flex items-center gap-2 text-sm font-semibold text-white bg-ink hover:bg-brand-600 transition px-4 sm:px-5 py-2.5 rounded-full shadow-soft">Sign Up</a>
            <button onClick={() => setOpen((v) => !v)} className="lg:hidden grid place-items-center w-10 h-10 rounded-lg border border-slate-200" aria-label="Menu">
              <Icon name="menu" className="w-5 h-5" strokeWidth={2} />
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden border-t border-slate-100 bg-white">
            <div className="px-5 sm:px-6 py-4 flex flex-col gap-1 text-[15px] font-medium text-slate2">
              {navLinks.map((l) => (
                <a key={l.label} className="py-2.5 hover:text-ink" href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
              ))}
            </div>
          </div>
        )}
      </header>
    </>
  )
}
