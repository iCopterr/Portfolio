import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const links = [
  { label: 'Home', href: '#hero' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(() => window.scrollY > 24)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function handleKeyDown(event) {
    if (event.key !== 'Escape' || !open) return
    setOpen(false)
    toggleRef.current.focus()
  }

  return (
    <header className={`site-header ${scrolled || open ? 'site-header-solid' : ''}`} onKeyDown={handleKeyDown}>
      <nav className="site-width site-nav" aria-label="Main navigation">
        <a href="#hero" className="nav-brand" onClick={() => setOpen(false)} aria-label="Sorayut Udomkitkoson, home">
          <span className="brand-mark" aria-hidden="true">SU</span>
          <span aria-hidden="true">Sorayut <span className="brand-surname">Udomkitkoson</span></span>
        </a>
        <ul className="desktop-nav">
          {links.slice(1, -1).map(link => (
            <li key={link.href}><a href={link.href}>{link.label}</a></li>
          ))}
        </ul>
        <a className="nav-contact" href="#contact">Contact <ArrowUpRight size={16} aria-hidden="true" /></a>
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
        <ul className="mobile-nav" id="mobile-navigation" hidden={!open}>
          {links.map(link => (
            <li key={link.href}><a href={link.href} onClick={() => setOpen(false)}>{link.label}</a></li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
