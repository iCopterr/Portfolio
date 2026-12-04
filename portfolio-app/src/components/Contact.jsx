import { ArrowUpRight, Mail, Phone } from 'lucide-react'
import GithubIcon from './GithubIcon'

const contactLinks = [
  { id: 'contact-email', Icon: Mail, label: 'Email', value: 'sorayot.u@gmail.com', href: 'mailto:sorayot.u@gmail.com' },
  { id: 'contact-github', Icon: GithubIcon, label: 'GitHub', value: '@iCopterr', href: 'https://github.com/iCopterr', external: true },
  { id: 'contact-phone', Icon: Phone, label: 'Phone', value: '0822328165', href: 'tel:0822328165' },
]

export default function Contact() {
  return (
    <section id="contact" className="section-padding contact-section space-scene mx-auto">
      <div className="surface-panel contact-console" data-reveal="panel">
        <div className="contact-radar" aria-hidden="true"><span /></div>
        <div className="section-heading" data-reveal="heading">
          <p className="eyebrow section-kicker">Communications</p>
          <h2>Get in Touch</h2>
          <p>I’m available from January 2027 for internships and software development opportunities.</p>
        </div>
        <div className="contact-links">
          {contactLinks.map(({ id, Icon, label, value, href, external }) => (
            <a className="contact-channel" key={id} id={id} href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
              <span className="panel-icon"><Icon size={20} aria-hidden="true" /></span>
              <span className="min-w-0">
                <span className="eyebrow block text-text-muted">{label}</span>
                <span className="contact-value">{value}</span>
              </span>
              <ArrowUpRight size={18} className="ml-auto shrink-0" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
