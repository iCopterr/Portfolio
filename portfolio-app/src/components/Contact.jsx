import { ArrowUpRight, Mail, Phone } from 'lucide-react'
import GithubIcon from './GithubIcon'

const contactLinks = [
  { id: 'contact-github', Icon: GithubIcon, label: 'GitHub', value: '@iCopterr', href: 'https://github.com/iCopterr' },
  { id: 'contact-email', Icon: Mail, label: 'Email', value: 'sorayot.u@gmail.com', href: 'mailto:sorayot.u@gmail.com' },
  { id: 'contact-phone', Icon: Phone, label: 'Phone', value: '0822328165', href: 'tel:0822328165' },
]

export default function Contact() {
  return (
    <section id="contact" className="section-padding contact-section mx-auto">
      <div className="section-heading">
        <h2>Get in Touch</h2>
        <p>I’m available from January 2027 for internships and software development opportunities.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {contactLinks.map(({ id, Icon, label, value, href }) => (
          <a
            key={id}
            id={id}
            href={href}
            target={id === 'contact-github' ? '_blank' : undefined}
            rel={id === 'contact-github' ? 'noreferrer' : undefined}
            className="surface-panel flex items-center gap-3 p-4 hover:border-accent/60 sm:p-5"
          >
            <span className="panel-icon"><Icon size={20} aria-hidden="true" /></span>
            <span className="min-w-0">
              <span className="eyebrow block text-text-muted">{label}</span>
              <span className="break-words text-sm font-semibold sm:text-base">{value}</span>
            </span>
            <ArrowUpRight size={18} className="ml-auto shrink-0 text-accent" aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  )
}
