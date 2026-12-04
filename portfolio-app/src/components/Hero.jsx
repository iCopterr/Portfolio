import { ArrowDown, Download, ArrowUpRight, Orbit } from 'lucide-react'
import GithubIcon from './GithubIcon'
import Starfield from './Starfield'

export default function Hero({ effectsEnabled }) {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <Starfield effectsEnabled={effectsEnabled} />
      <div className="hero-art" aria-hidden="true">
        <div className="planet-system">
          <div className="planet-orbit planet-orbit-outer" />
          <div className="planet-orbit planet-orbit-back" />
          <div className="hero-planet" />
          <div className="planet-orbit planet-orbit-front" />
          <div className="hero-moon" />
        </div>
      </div>
      <div className="site-width hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-role"><Orbit size={17} aria-hidden="true" /> Software Engineering Student</p>
          <h1 id="hero-title">Sorayut <span>Udomkitkoson</span></h1>
          <p className="hero-intro">I build full-stack web apps, automate workflows with Python, and explore AI-assisted game development.</p>
          <div className="hero-actions">
            <a id="hero-view-projects" className="btn-primary" href="#projects">View Projects <ArrowDown size={17} aria-hidden="true" /></a>
            <a id="hero-contact" className="btn-secondary" href="#contact">Contact Me <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
          <p className="hero-availability"><span aria-hidden="true" /> Available from January 2027</p>
        </div>
        <div className="hero-footer">
          <a className="hero-scroll" href="#projects"><ArrowDown size={15} aria-hidden="true" /> Scroll to explore</a>
          <div className="hero-resources" aria-label="Portfolio resources" role="group">
            <a id="hero-github" href="https://github.com/iCopterr" target="_blank" rel="noreferrer"><GithubIcon size={17} /> GitHub</a>
            <a href="/resume.pdf" download="Sorayut-Udomkitkoson-Resume.pdf"><Download size={16} aria-hidden="true" /> Résumé</a>
            <a href="/cv.pdf" download="Sorayut-Udomkitkoson-CV.pdf"><Download size={16} aria-hidden="true" /> CV</a>
          </div>
        </div>
      </div>
    </section>
  )
}
