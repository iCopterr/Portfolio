import { BriefcaseBusiness, GraduationCap, Terminal } from 'lucide-react'

const responsibilities = [
  'Diagnosed and resolved software-related problems and assisted with hardware troubleshooting.',
  'Prepared computers and equipment for users.',
  'Handled equipment issuance, returns, and handovers.',
  'Supported day-to-day IT operations and general technical support.',
]
const skills = ['Windows Batch Scripting', 'IT Support', 'Hardware Troubleshooting', 'Software Troubleshooting', 'Computer Setup', 'Technical Problem-Solving', 'IT Asset Management']

export default function Experience() {
  return (
    <section id="experience" className="section-padding mx-auto space-scene timeline-section">
      <div className="section-heading split-heading" data-reveal="heading">
        <div><p className="eyebrow section-kicker">Mission Timeline</p><h2>Experience &amp; Education</h2></div>
        <p>My IT operations internship and Software Engineering studies at Mahidol University.</p>
      </div>
      <ol className="timeline">
        <li className="timeline-entry" data-reveal="milestone">
          <span className="timeline-point" aria-hidden="true"><BriefcaseBusiness size={19} /></span>
          <article className="surface-panel timeline-panel">
            <header>
              <div><p className="eyebrow section-kicker">LINE BK</p><h3>IT Support Intern</h3></div>
              <p className="timeline-date"><time dateTime="2026-05-25">May 25</time> – <time dateTime="2026-07-31">July 31, 2026</time></p>
            </header>
            <p>Gained practical experience supporting IT operations, troubleshooting computer systems, preparing devices, and helping manage equipment throughout its lifecycle.</p>
            <div className="timeline-note">
              <h4><Terminal size={18} aria-hidden="true" /> Computer setup automation</h4>
              <p>Created Windows Batch scripts to assist with computer setup and configuration.</p>
            </div>
            <ul className="timeline-responsibilities">{responsibilities.map(item => <li key={item}>{item}</li>)}</ul>
            <ul className="flex flex-wrap gap-2">{skills.map(skill => <li className="tech-badge" key={skill}>{skill}</li>)}</ul>
          </article>
        </li>
        <li className="timeline-entry" data-reveal="milestone">
          <span className="timeline-point" aria-hidden="true"><GraduationCap size={21} /></span>
          <article className="surface-panel timeline-panel">
            <header>
              <div><p className="eyebrow section-kicker">Mahidol University</p><h3>Software Engineering Track</h3></div>
              <p className="timeline-date">Expected graduation <time dateTime="2027-05">May 2027</time></p>
            </header>
            <p>Fourth-year student in the Faculty of Information and Communication Technology (ICT).</p>
          </article>
        </li>
      </ol>
    </section>
  )
}
