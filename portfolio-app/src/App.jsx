import { MotionConfig } from 'framer-motion'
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
  return (
    <MotionConfig reducedMotion="user"><div className="min-h-screen bg-bg-primary">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />

      <main id="main-content">
        <Hero />
        <SectionDivider />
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
    </div></MotionConfig>
  )
}
