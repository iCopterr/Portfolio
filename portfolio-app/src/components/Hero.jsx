import { ArrowDown, Download, ArrowUpRight } from 'lucide-react'
import GithubIcon from './GithubIcon'

export default function Hero() {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <picture className="hero-image">
        <source media="(max-width: 640px)" srcSet="/field-at-night-mobile.webp" />
        <img src="/field-at-night.webp" width="1536" height="1024" alt="" fetchPriority="high" />
      </picture>
      <div className="hero-scrim" />
      <div className="site-width hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-role">Software Engineering Student</p>
          <h1 id="hero-title">Sorayut <span>Udomkitkoson</span></h1>
          <p className="hero-intro">
            I build full-stack web apps, automate workflows with Python, and explore AI-assisted game development.
          </p>
          <div className="hero-actions">
            <a id="hero-view-projects" className="btn-primary" href="#projects">
              Explore Projects <ArrowDown size={17} aria-hidden="true" />
            </a>
            <a id="hero-contact" className="btn-secondary" href="#contact">
              Contact Me <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
          <p className="hero-availability"><span aria-hidden="true" /> Available from January 2027</p>
        </div>
        <div className="hero-footer">
          <p>Mahidol University <span>·</span> Year 4 <span>·</span> Expected graduation May 2027</p>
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
