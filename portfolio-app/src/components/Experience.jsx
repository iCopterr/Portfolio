import { Terminal } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const responsibilities = ['Diagnosed and resolved software-related problems and assisted with hardware troubleshooting.', 'Prepared computers and equipment for users.', 'Handled equipment issuance, returns, and handovers.', 'Supported day-to-day IT operations and general technical support.']
const skills = ['Windows Batch Scripting', 'IT Support', 'Hardware Troubleshooting', 'Software Troubleshooting', 'Computer Setup', 'Technical Problem-Solving', 'IT Asset Management']

export default function Experience() {
  return <section id="experience" className="experience-section section-space">
    <div className="shell"><Reveal><SectionHeading number="02" label="Learning in practice" title="Work" accent="experience." /></Reveal>
      <Reveal className="experience-entry"><div className="experience-date"><span className="timeline-marker" aria-hidden="true" /><p className="eyebrow">2026</p><p><time dateTime="2026-05-25">May 25</time> —<br /><time dateTime="2026-07-31">July 31, 2026</time></p><span className="mono">Internship</span></div>
        <article className="experience-content"><div className="experience-title"><div><p className="company-name">LINE BK</p><h3>IT Support Intern</h3></div></div>
          <p className="experience-intro">Gained practical experience supporting IT operations, troubleshooting computer systems, preparing devices, and helping manage equipment throughout its lifecycle.</p>
          <div className="automation-note"><Terminal size={22} aria-hidden="true" /><div><h4>Computer setup automation</h4><p>Created Windows Batch scripts to assist with computer setup and configuration.</p></div></div>
          <ul className="responsibilities">{responsibilities.map(item => <li key={item}>{item}</li>)}</ul>
          <div className="experience-skills">{skills.map(skill => <span key={skill}>{skill}</span>)}</div>
        </article>
      </Reveal>
    </div>
  </section>
}
