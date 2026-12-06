import { useState, useEffect } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const links = [
  { label: 'Home', href: '#hero' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#hero')
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(`#${entry.target.id}`) })
    }, { rootMargin: '-12% 0px -65% 0px', threshold: 0 })
    document.querySelectorAll('main > section[id]').forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (!open) return
    const onKey = event => {
      if (event.key === 'Escape') {
        setOpen(false)
        document.getElementById('nav-menu-toggle')?.focus()
      }
    }
    const closeOutside = event => { if (!event.target.closest('.site-header')) setOpen(false) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', closeOutside)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', closeOutside)
    }
  }, [open])
  useEffect(() => {
    const media = window.matchMedia('(min-width: 900px)')
    const closeOnDesktop = () => { if (media.matches) setOpen(false) }
    media.addEventListener('change', closeOnDesktop)
    return () => media.removeEventListener('change', closeOnDesktop)
  }, [])
  return <header className="site-header">
    <nav className="shell nav-inner" aria-label="Main navigation">
      <a href="#hero" className="wordmark" aria-label="Sorayut Udomkitkoson, home" onClick={() => setOpen(false)}>
        <span className="brand-symbol" aria-hidden="true">s<span>u</span><i /></span>
        <span className="wordmark-caption">SORAYUT<br /><span>UDOMKITKOSON</span></span>
      </a>
      <ul className="desktop-navigation">{links.map(link => <li key={link.href}><a href={link.href} aria-current={active === link.href ? 'location' : undefined}>{link.label}</a></li>)}</ul>
      <a href="/resume.pdf" download="Sorayut-Udomkitkoson-Resume.pdf" className="nav-resume">Resume <ArrowUpRight size={15} aria-hidden="true" /></a>
      <button id="nav-menu-toggle" className="menu-toggle" onClick={() => setOpen(value => !value)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-navigation">{open ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}</button>
    </nav>
    <nav id="mobile-navigation" className="mobile-navigation" aria-label="Mobile navigation" hidden={!open}>
      <ul className="shell">{links.map((link, index) => <li key={link.href}><a href={link.href} onClick={() => setOpen(false)} aria-current={active === link.href ? 'location' : undefined}><span className="mono">0{index}</span>{link.label}<ArrowUpRight size={18} aria-hidden="true" /></a></li>)}</ul>
    </nav>
  </header>
}
