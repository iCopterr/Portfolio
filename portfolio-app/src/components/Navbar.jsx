import { useRef, useState } from 'react'
import { ArrowUpRight, Menu, Orbit, X } from 'lucide-react'

const links = [
  { label: 'Home', href: 'hero' },
  { label: 'Projects', href: 'projects' },
  { label: 'About', href: 'about' },
  { label: 'Skills', href: 'skills' },
  { label: 'Timeline', href: 'experience' },
  { label: 'Contact', href: 'contact' },
]

export default function Navbar({ activeSection, effectsEnabled, onToggleEffects }) {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)

  function handleKeyDown(event) {
    if (event.key !== 'Escape' || !open) return
    setOpen(false)
    toggleRef.current.focus()
  }

  function navLink({ label, href }) {
    return (
      <li key={href}>
        <a href={`#${href}`} aria-current={activeSection === href ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>
      </li>
    )
  }

  return (
    <header className={open ? 'site-header site-header-open' : 'site-header'} onKeyDown={handleKeyDown}>
      <nav className="site-width site-nav" aria-label="Main navigation">
        <a href="#hero" className="nav-brand" onClick={() => setOpen(false)} aria-label="Sorayut Udomkitkoson, home" aria-current={activeSection === 'hero' ? 'location' : undefined}>
          <span className="brand-mark"><Orbit size={20} aria-hidden="true" /></span>
          <span aria-hidden="true">SORAYUT</span>
        </a>
        <ul className="desktop-nav">{links.slice(1, -1).map(navLink)}</ul>
        <div className="nav-tools">
          <button type="button" className="motion-toggle" aria-pressed={effectsEnabled} onClick={onToggleEffects} aria-label="Motion effects">Motion {effectsEnabled ? 'on' : 'off'}<span aria-hidden="true" /></button>
          <a className="nav-contact" href="#contact" aria-current={activeSection === 'contact' ? 'location' : undefined}>Contact <ArrowUpRight size={16} aria-hidden="true" /></a>
          <button
            id="nav-menu-toggle"
            className="nav-toggle"
            ref={toggleRef}
            type="button"
            onClick={() => setOpen(value => !value)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
          </button>
        </div>
        <ul className="mobile-nav" id="mobile-navigation" hidden={!open}>{links.map(navLink)}</ul>
      </nav>
    </header>
  )
}
