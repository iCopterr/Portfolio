import { Terminal, Server, MonitorSmartphone, Database, Wrench, Workflow } from 'lucide-react'

const skillGroups = [
  {
    "label": "Programming Languages",
    Icon: Terminal,
    "skills": [
      "Python",
      "JavaScript",
      "Java",
      "Luau",
      "Dart",
      "SQL",
      "C",
      "HTML / CSS",
      "Windows Batch Scripting"
    ]
  },
  {
    "label": "Backend",
    Icon: Server,
    "skills": [
      "Node.js",
      "Express.js",
      "Flask",
      "REST API Development"
    ]
  },
  {
    "label": "Frontend / Mobile",
    Icon: MonitorSmartphone,
    "skills": [
      "React",
      "Flutter",
      "HTML / CSS",
      "Tailwind CSS"
    ]
  },
  {
    "label": "Databases",
    Icon: Database,
    "skills": [
      "MySQL",
      "SQLite"
    ]
  },
  {
    "label": "Development Tools",
    Icon: Wrench,
    "skills": [
      "Git",
      "GitHub",
      "Roblox Studio",
      "Rojo",
      "VS Code",
      "Vercel"
    ]
  },
  {
    "label": "Automation / Other",
    Icon: Workflow,
    "skills": [
      "OpenCV",
      "NumPy",
      "PyAutoGUI",
      "PyDirectInput",
      "Tkinter",
      "Windows Troubleshooting",
      "AI-Assisted Development"
    ]
  }
]

export default function Skills() {
  return (
    <section id="skills" className="section-padding mx-auto">
      <div className="section-heading"><h2>Skills</h2></div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map(({ label, Icon, skills }) => (
          <article key={label} className="surface-panel p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <span className="panel-icon"><Icon size={20} aria-hidden="true" /></span>
              <h3 className="font-semibold">{label}</h3>
            </div>
            <ul className="flex flex-wrap gap-2">
              {skills.map(skill => <li className="tech-badge" key={skill}>{skill}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
