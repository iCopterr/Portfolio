import { ArrowUpRight, Download } from 'lucide-react'
import Reveal from './Reveal'

const links = [
  { id: 'contact-email', label: 'Email', value: 'sorayot.u@gmail.com', href: 'mailto:sorayot.u@gmail.com' },
  { id: 'contact-github', label: 'GitHub', value: '@iCopterr', href: 'https://github.com/iCopterr', external: true },
  { id: 'contact-phone', label: 'Phone', value: '0822328165', href: 'tel:0822328165' },
]

export default function Contact() {
  return <section id="contact" className="contact-section section-space shell">
    <Reveal><div className="contact-topline"><p className="eyebrow"><span>05 /</span> Get in touch</p><p className="availability"><span />Available from January 2027</p></div>
      <div className="contact-intro"><h2>Let’s build<br /><em>something real.</em></h2><div><p>I'm available from January 2027 for internship or software development opportunities. Feel free to reach out via any of the channels below.</p><div className="contact-downloads"><a href="/resume.pdf" download="Sorayut-Udomkitkoson-Resume.pdf" className="text-link"><Download size={16} aria-hidden="true" /> Download Resume</a><a href="/cv.pdf" download="Sorayut-Udomkitkoson-CV.pdf" className="subtle-link">Download CV <ArrowUpRight size={15} aria-hidden="true" /></a></div></div></div>
      <div className="contact-directory">{links.map(link => <a key={link.id} id={link.id} href={link.href} target={link.external ? '_blank' : undefined} rel={link.external ? 'noreferrer' : undefined}><span className="eyebrow">{link.label}</span><span className="contact-value">{link.value}</span><ArrowUpRight size={24} aria-hidden="true" /></a>)}</div>
    </Reveal>
  </section>
}
