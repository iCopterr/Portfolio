import { useEffect, useRef, useState } from 'react'
import Experience from './components/Experience'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import SectionDivider from './components/SectionDivider'

export default function App() {
  const mainRef = useRef(null)
  const [activeSection, setActiveSection] = useState('hero')
  const [effectsEnabled, setEffectsEnabled] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const main = mainRef.current
    const sections = [...main.querySelectorAll(':scope > section[id]')]
    let frame = 0
    let currentSection

    function updateScroll() {
      frame = 0
      const headerHeight = document.querySelector('.site-header').offsetHeight
      const viewportHeight = window.innerHeight
      const activationLine = headerHeight + viewportHeight * .24
      const layout = sections.map(section => ({ section, top: section.getBoundingClientRect().top }))
      const closest = layout.findLast(({ top }) => top <= activationLine) ?? layout[0]
      const atBottom = window.scrollY > 0 && window.scrollY + viewportHeight >= document.documentElement.scrollHeight - 3
      const nextSection = atBottom ? sections.at(-1).id : closest.section.id

      if (nextSection !== currentSection) {
        currentSection = nextSection
        setActiveSection(nextSection)
      }

      if (effectsEnabled) {
        for (const { section, top } of layout) {
          const offset = Math.max(-1, Math.min(1, top / viewportHeight))
          section.style.setProperty('--scene-drift', `${offset}`)
        }
      }
    }

    function requestUpdate() {
      if (!frame) frame = requestAnimationFrame(updateScroll)
    }

    const observer = 'IntersectionObserver' in window
      ? new IntersectionObserver(entries => {
        for (const { target, isIntersecting } of entries) {
          target.classList.toggle('in-view', isIntersecting)
        }
      }, { rootMargin: '0px 0px -8% 0px' })
      : null

    if (observer) {
      main.classList.add('scenes-observed')
      main.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element))
    }

    const resize = new ResizeObserver(requestUpdate)
    resize.observe(main)
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)
    requestUpdate()

    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      observer?.disconnect()
      main.classList.remove('scenes-observed')
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
    }
  }, [effectsEnabled])

  return (
    <div className={effectsEnabled ? 'site-shell' : 'site-shell effects-paused'}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar
        activeSection={activeSection}
        effectsEnabled={effectsEnabled}
        onToggleEffects={() => setEffectsEnabled(enabled => !enabled)}
      />
      <main id="main-content" ref={mainRef} tabIndex={-1}>
        <Hero effectsEnabled={effectsEnabled} />
        <Projects />
        <SectionDivider />
        <About />
        <SectionDivider />
        <Skills />
        <SectionDivider />
        <Experience />
        <SectionDivider />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
