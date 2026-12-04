import { useId, useRef, useState } from 'react'
import { AnimatePresence, motion, useIsPresent } from 'framer-motion'
import { ArrowUpRight, Menu, Orbit, X } from 'lucide-react'
import { uiTransition } from '../animation/transitions'

const links = [
  { label: 'Home', href: 'hero' },
  { label: 'Projects', href: 'projects' },
  { label: 'About', href: 'about' },
  { label: 'Skills', href: 'skills' },
  { label: 'Timeline', href: 'experience' },
  { label: 'Contact', href: 'contact' },
]

function MobileLinks({ children, effectsEnabled }) {
  const isPresent = useIsPresent()
  return (
    <motion.ul
      className="mobile-nav"
      inert={!isPresent}
      initial={effectsEnabled ? { opacity: 0, y: -8 } : false}
      animate={{ opacity: 1, y: 0 }}
      exit={effectsEnabled ? { opacity: 0, y: -6 } : undefined}
      transition={uiTransition(effectsEnabled, .19)}
    >
      {children}
    </motion.ul>
  )
}

export default function Navbar({ activeSection, effectsEnabled, prefersReducedMotion, onToggleEffects }) {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)
  const indicatorId = useId()

  function handleKeyDown(event) {
    if (event.key !== 'Escape' || !open) return
    setOpen(false)
    toggleRef.current.focus()
  }

  function navLink({ label, href }, desktop = false) {
    const current = activeSection === href
    return (
      <li key={href}>
        <a href={`#${href}`} aria-current={current ? 'location' : undefined} onClick={() => setOpen(false)}>
          {label}
          {desktop && current && <motion.span className="nav-indicator" layoutId={effectsEnabled ? indicatorId : undefined} transition={uiTransition(effectsEnabled, .31)} aria-hidden="true" />}
        </a>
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
        <ul className="desktop-nav">{links.slice(1, -1).map(link => navLink(link, true))}</ul>
        <div className="nav-tools">
          <button type="button" className="motion-toggle" aria-pressed={effectsEnabled} disabled={prefersReducedMotion} onClick={onToggleEffects} aria-label="Motion effects">Motion {effectsEnabled ? 'on' : 'off'}<span aria-hidden="true" /></button>
          <a className="nav-contact" href="#contact" aria-current={activeSection === 'contact' ? 'location' : undefined}>Contact <ArrowUpRight size={16} aria-hidden="true" /></a>
          <motion.button
            id="nav-menu-toggle"
            className="nav-toggle"
            ref={toggleRef}
            type="button"
            onClick={() => setOpen(value => !value)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            whileTap={effectsEnabled ? { scale: .91 } : undefined}
          >
            {open ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
          </motion.button>
        </div>
        <div className="mobile-navigation" id="mobile-navigation">
          <AnimatePresence initial={false}>
            {open && <MobileLinks key="menu" effectsEnabled={effectsEnabled}>{links.map(link => navLink(link))}</MobileLinks>}
          </AnimatePresence>
        </div>
      </nav>
    </header>
  )
}
