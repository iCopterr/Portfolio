import { MotionConfig } from 'framer-motion'
import Experience from './components/Experience'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return <MotionConfig reducedMotion="user"><div className="portfolio">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Navbar />
    <main id="main-content"><Hero /><Projects /><Experience /><Skills /><About /><Contact /></main>
    <Footer />
  </div></MotionConfig>
}
