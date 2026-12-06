import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const skillGroups = [
  { label: 'Programming Languages', skills: ['Python', 'JavaScript', 'Java', 'Luau', 'Dart', 'SQL', 'C', 'HTML / CSS', 'Windows Batch Scripting'] },
  { label: 'Backend', skills: ['Node.js', 'Express.js', 'Flask', 'REST API Development'] },
  { label: 'Frontend / Mobile', skills: ['React', 'Flutter', 'HTML / CSS', 'Tailwind CSS'] },
  { label: 'Databases', skills: ['MySQL', 'SQLite'] },
  { label: 'Development Tools', skills: ['Git', 'GitHub', 'Roblox Studio', 'Rojo', 'VS Code', 'Vercel'] },
  { label: 'Automation / Other', skills: ['OpenCV', 'NumPy', 'PyAutoGUI', 'PyDirectInput', 'Tkinter', 'Windows Troubleshooting', 'AI-Assisted Development'] },
]

export default function Skills() {
  return <section id="skills" className="section-space shell">
    <Reveal><SectionHeading number="03" label="What I work with" title="Technical" accent="skills." /></Reveal>
    <Reveal><div className="skill-directory">{skillGroups.map((group, index) => <div className="skill-row" key={group.label}><span className="skill-number mono">{String(index + 1).padStart(2, '0')}</span><h3>{group.label}</h3><ul>{group.skills.map(skill => <li key={skill}>{skill}</li>)}</ul></div>)}</div></Reveal>
  </section>
}
