import { ArrowDown, ArrowUpRight, Download, Mail } from 'lucide-react'
import GithubIcon from './GithubIcon'
import OrbitalDiagram from './OrbitalDiagram'

export default function Hero() {
  return <section id="hero" className="hero shell">
    <div className="hero-topline"><p className="eyebrow">Software engineering portfolio</p><p className="availability"><span />Available from January 2027</p></div>
    <div className="hero-composition">
      <div className="hero-copy">
        <p className="eyebrow hero-kicker">Mahidol University / Year 4</p>
        <h1>Sorayut<br /><em>Udomkitkoson</em><span className="name-period">.</span></h1>
        <p className="hero-role">Software Engineering Student<br /><span>Backend &amp; Full Stack Development</span></p>
        <p className="hero-intro">Fourth-year ICT student at Mahidol University with experience in web development, Python automation, and AI-assisted game development. I enjoy building practical software, solving technical problems, and learning through real projects.</p>
        <div className="hero-actions"><a id="hero-view-projects" href="#projects" className="btn-primary">Explore Projects <ArrowDown size={17} aria-hidden="true" /></a><a id="hero-github" href="https://github.com/iCopterr" target="_blank" rel="noreferrer" className="text-link"><GithubIcon size={17} /> GitHub <ArrowUpRight size={15} aria-hidden="true" /></a></div>
        <div className="hero-secondary"><a href="/resume.pdf" download="Sorayut-Udomkitkoson-Resume.pdf"><Download size={14} aria-hidden="true" /> Download Resume</a><a href="/cv.pdf" download="Sorayut-Udomkitkoson-CV.pdf">Download CV <ArrowUpRight size={14} aria-hidden="true" /></a><a id="hero-contact" href="#contact"><Mail size={14} aria-hidden="true" /> Contact Me</a></div>
      </div>
      <OrbitalDiagram />
    </div>
    <div className="hero-bottom"><p>Mahidol University · Year 4 · Expected graduation May 2027</p><a href="#projects" className="scroll-link">Scroll to explore <ArrowDown size={14} aria-hidden="true" /></a></div>
  </section>
}
