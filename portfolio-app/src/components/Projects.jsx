import { useState } from 'react'
import { projects, projectFilters } from '../data/projects'
import ProjectCard from './ProjectCard'
import ProjectDetailModal from './ProjectDetailModal'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const visible = projects.filter(project => filter === 'All' || project.filter === filter)
  return <section id="projects" className="section-space shell">
    <Reveal><SectionHeading number="01" label="What I’ve built" title="Selected" accent="projects.">Practical software across web, automation, games, and mobile. Explore the systems, tools, and decisions behind each project.</SectionHeading></Reveal>
    <div role="group" aria-label="Filter projects by category" className="project-filters">{projectFilters.map(item => <button key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}{item === 'All' && <span>{String(projects.length).padStart(2, '0')}</span>}</button>)}</div>
    <p role="status" aria-atomic="true" className="project-count mono">{visible.length} {visible.length === 1 ? 'project' : 'projects'} · {filter}</p>
    <div className="project-index">{visible.map(project => <Reveal key={project.id} className={project.featured ? 'featured-wrapper' : 'compact-wrapper'}><ProjectCard project={project} index={projects.indexOf(project)} onOpen={setSelected} /></Reveal>)}</div>
    {selected && <ProjectDetailModal key={selected.id} project={selected} onClose={() => setSelected(null)} />}
  </section>
}
