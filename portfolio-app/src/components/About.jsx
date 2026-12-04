import { GraduationCap, Cpu, Globe, Heart } from 'lucide-react'

const highlights = [
  {
    icon: <GraduationCap size={20} aria-hidden="true" />,
    label: 'Education',
    value: 'ICT Mahidol — Software Engineering Track (Year 4) · Expected May 2027',
  },
  {
    icon: <Globe size={20} aria-hidden="true" />,
    label: 'Focus',
    value: 'Full Stack Web · Software Engineer',
  },
  {
    icon: <Cpu size={20} aria-hidden="true" />,
    label: 'Interests',
    value: 'Backend Development · Software Automation',
  },
  {
    icon: <Heart size={20} aria-hidden="true" />,
    label: 'Currently',
    value: 'Available from January 2027',
  },
]

export default function About() {
  return (
    <section id="about" className="section-padding mx-auto space-scene about-section">
      <div className="about-layout">
        <div data-reveal="aside">
          <div className="section-heading" data-reveal="heading"><p className="eyebrow section-kicker">Mission Control</p><h2>About Me</h2></div>

          <div className="space-y-5 text-text-secondary text-base leading-relaxed">
            <p>
              I'm <span className="text-text-primary font-semibold">Sorayut Udomkitkoson</span>, a
              fourth-year ICT student at Mahidol University specializing in Software Engineering. I enjoy
              backend and full-stack software development. Through academic and personal projects,
              I’ve worked with Python, JavaScript, Node.js, Express.js, and relational databases to build practical applications.
            </p>
            <p>
              My projects include a{' '}
              <span className="text-accent">full-stack e-commerce platform</span> with
              authentication and admin systems, a{' '}
              <span className="text-accent">Flutter-based fitness app</span>, and a{' '}
              <span className="text-accent">Python-based voice authentication system</span>{' '}
              involving signal processing.
            </p>
            <p>
              Beyond university projects, I’ve developed a desktop automation application used by more than 50 people
              and explored AI-assisted development through Roblox games involving client-server systems, persistent data, and virtual economies.
            </p>
            <p>
              I also completed an IT Support internship at LINE BK, gaining practical experience in computer setup automation, troubleshooting, and IT operations.
            </p>
            <p>
              I’m looking for opportunities to contribute to real software projects, improve my engineering skills, and learn from experienced developers.
            </p>
          </div>
        </div>

        <aside className="surface-panel station-panel" aria-label="Developer profile" data-reveal="panel">
          <div className="station-display" data-reveal aria-hidden="true"><i /><span>SU</span></div>
          <dl className="station-data">
            {highlights.map(highlight => (
              <div key={highlight.label} className="station-row">
                {highlight.icon}
                <div>
                  <dt className="eyebrow">{highlight.label}</dt>
                  <dd>{highlight.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  )
}
