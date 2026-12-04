import { useState } from 'react'
import { Terminal, Server, MonitorSmartphone, Database, Wrench, Workflow } from 'lucide-react'

const skillGroups = [
  {
    label: 'Programming Languages', Icon: Terminal, skills: {
      Python: 'Scripting, signal processing, computer vision, and automation.',
      JavaScript: 'Application logic for the browser and server.',
      Java: 'Object-oriented programming and general-purpose applications.',
      Luau: 'Typed scripting for Roblox client and server systems.',
      Dart: 'The language used to build applications with Flutter.',
      SQL: 'Querying and organizing relational data.',
      C: 'Low-level, procedural programming.',
      'HTML / CSS': 'Semantic structure, styles, and responsive layouts.',
      'Windows Batch Scripting': 'Automating Windows setup and configuration tasks.',
    },
  },
  {
    label: 'Backend', Icon: Server, skills: {
      'Node.js': 'Running JavaScript on the server.',
      'Express.js': 'Routing and middleware for Node.js web applications.',
      Flask: 'A lightweight framework for Python web applications.',
      'REST API Development': 'Designing HTTP endpoints for application data and actions.',
    },
  },
  {
    label: 'Frontend / Mobile', Icon: MonitorSmartphone, skills: {
      React: 'Building interactive user interfaces from components.',
      Flutter: 'Building cross-platform mobile interfaces.',
      'HTML / CSS': 'Page structure and responsive presentation.',
      'Tailwind CSS': 'Composing interface styles with utility classes.',
    },
  },
  {
    label: 'Databases', Icon: Database, skills: {
      MySQL: 'A relational database server used in the e-commerce project.',
      SQLite: 'An embedded relational database stored in a local file.',
    },
  },
  {
    label: 'Development Tools', Icon: Wrench, skills: {
      Git: 'Version control for source code.',
      GitHub: 'Repository hosting and collaboration.',
      'Roblox Studio': 'Creating and testing Roblox experiences.',
      Rojo: 'Syncing Roblox project source with Studio.',
      'VS Code': 'Editing and debugging source code.',
      Vercel: 'Hosting and deploying web applications.',
    },
  },
  {
    label: 'Automation / Other', Icon: Workflow, skills: {
      OpenCV: 'Computer vision and image processing.',
      NumPy: 'Numerical operations on arrays in Python.',
      PyAutoGUI: 'Automating desktop input and interaction with Python.',
      PyDirectInput: 'Sending keyboard and mouse input on Windows.',
      Tkinter: 'Creating desktop interfaces in Python.',
      'Windows Troubleshooting': 'Diagnosing software and device issues.',
      'AI-Assisted Development': 'Using AI tools to support software development.',
    },
  },
]

export default function Skills() {
  const [groupIndex, setGroupIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const group = skillGroups[groupIndex]
  const technologies = Object.keys(group.skills)
  const current = selected ?? technologies[0]
  const Icon = group.Icon

  function changeGroup(index) {
    setGroupIndex(index)
    setSelected(null)
  }

  return (
    <section id="skills" className="section-padding mx-auto space-scene skills-section">
      <div className="section-heading split-heading" data-reveal="heading">
        <div><p className="eyebrow section-kicker">Technology Galaxy</p><h2>Skills</h2></div>
        <p>Explore a category, then select a technology to see what it’s used for.</p>
      </div>
      <div className="skills-console surface-panel" data-reveal="panel">
        <div className="skill-categories" role="group" aria-label="Technology categories">
          {skillGroups.map(({ label, Icon: CategoryIcon }, index) => (
            <button key={label} type="button" onClick={() => changeGroup(index)} aria-pressed={groupIndex === index} aria-controls="skill-constellation">
              <CategoryIcon size={18} aria-hidden="true" /> {label}
            </button>
          ))}
        </div>
        <div className="skill-constellation" id="skill-constellation">
          <div className="skill-orbits" aria-hidden="true"><span /><span /><span /><i /></div>
          <div className="skill-category-title"><span className="panel-icon"><Icon size={22} aria-hidden="true" /></span><h3>{group.label}</h3></div>
          <div className="skill-nodes" role="group" aria-label={`${group.label} technologies`}>
            {technologies.map(name => (
              <button key={name} type="button" aria-pressed={current === name} aria-controls="skill-detail" onClick={() => setSelected(name)} onPointerEnter={event => { if (event.pointerType === 'mouse') setSelected(name) }}>
                <span aria-hidden="true" />{name}
              </button>
            ))}
          </div>
          <div className="skill-detail" id="skill-detail" aria-live="polite" aria-atomic="true">
            <h4>{current}</h4>
            <p>{group.skills[current]}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
