import { useState } from 'react'
import { projects, projectFilters } from '../data/projects'
import ProjectCard from './ProjectCard'
import ProjectDetailModal from './ProjectDetailModal'

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const visible = projects.filter(project => filter === 'All' || project.filter === filter)

  return (
    <section id="projects" className="section-padding mx-auto">
      <div className="section-heading projects-heading">
        <h2>Selected Projects</h2>
        <p>Full-stack web, automation, mobile, and game development. Open a project to see how it was built.</p>
      </div>
      <div className="project-toolbar">
        <div role="group" aria-label="Filter projects by category" className="project-filters">
          {projectFilters.map(category => (
            <button key={category} type="button" aria-pressed={filter === category} onClick={() => setFilter(category)}>
              {category}
            </button>
          ))}
        </div>
        <p className="project-count" aria-live="polite" aria-atomic="true">
          {visible.length} {visible.length === 1 ? 'project' : 'projects'} · {filter}
        </p>
      </div>
      <div key={filter} className={filter === 'All' ? 'project-grid project-grid-all' : 'project-grid'}>
        {visible.map(project => <ProjectCard key={project.id} project={project} onOpen={setSelected} />)}
      </div>
      {selected && <ProjectDetailModal key={selected.id} project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
