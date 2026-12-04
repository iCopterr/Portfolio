import { useEffect, useRef } from 'react'
import Experience from './components/Experience'
import Navbar         from './components/Navbar'
import Hero           from './components/Hero'
import Projects       from './components/Projects'
import Skills         from './components/Skills'
import About          from './components/About'
import Contact        from './components/Contact'
import Footer         from './components/Footer'
import SectionDivider from './components/SectionDivider'

export default function App() {
  const mainRef = useRef(null)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return

    const headings = mainRef.current.querySelectorAll('.section-heading')
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('section-heading-visible')
        observer.unobserve(entry.target)
      }
    }, { threshold: 0.25 })

    headings.forEach(heading => observer.observe(heading))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-bg-primary">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />

      <main id="main-content" ref={mainRef} tabIndex={-1}>
        <Hero />
        <Projects />
        <SectionDivider />
        <Experience />
        <SectionDivider />
        <Skills />
        <SectionDivider />
        <About />
        <SectionDivider />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
