import { useEffect, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import useMediaQuery from './animation/useMediaQuery'
import useSpaceMotion from './animation/useSpaceMotion'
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
  const flightRef = useRef({ x: 0, y: 0, travel: 0 })
  const [activeSection, setActiveSection] = useState('hero')
  const [motionRequested, setMotionRequested] = useState(true)
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)', true)
  const effectsEnabled = motionRequested && !prefersReducedMotion

  useSpaceMotion(mainRef, flightRef, effectsEnabled)

  useEffect(() => {
    const main = mainRef.current
    const sections = [...main.querySelectorAll(':scope > section[id]')]
    const header = document.querySelector('.site-header')
    let frame = 0
    let currentSection

    function updateScroll() {
      frame = 0
      const viewportHeight = window.innerHeight
      const activationLine = header.offsetHeight + viewportHeight * .24
      const closest = sections.findLast(section => section.getBoundingClientRect().top <= activationLine) ?? sections[0]
      const atBottom = window.scrollY > 0 && window.scrollY + viewportHeight >= document.documentElement.scrollHeight - 3
      const nextSection = atBottom ? sections.at(-1).id : closest.id

      if (nextSection !== currentSection) {
        currentSection = nextSection
        setActiveSection(nextSection)
      }
    }

    function requestUpdate() {
      if (!frame) frame = requestAnimationFrame(updateScroll)
    }

    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        target.classList.toggle('in-view', isIntersecting)
      }
    }, { rootMargin: '0px 0px -8% 0px' })

    main.querySelectorAll('.timeline-entry').forEach(element => observer.observe(element))

    const resize = new ResizeObserver(requestUpdate)
    resize.observe(main)
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)
    requestUpdate()

    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      observer.disconnect()
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
    }
  }, [])

  return (
    <MotionConfig reducedMotion={effectsEnabled ? 'never' : 'always'}>
      <div className={effectsEnabled ? 'site-shell' : 'site-shell effects-paused'}>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navbar
          activeSection={activeSection}
          effectsEnabled={effectsEnabled}
          prefersReducedMotion={prefersReducedMotion}
          onToggleEffects={() => setMotionRequested(enabled => !enabled)}
        />
        <main id="main-content" ref={mainRef} tabIndex={-1}>
          <Hero effectsEnabled={effectsEnabled} flightRef={flightRef} />
          <Projects effectsEnabled={effectsEnabled} />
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
    </MotionConfig>
  )
}
