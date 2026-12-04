import { useState } from 'react'
import { AnimatePresence, LayoutGroup } from 'framer-motion'
import { projects, projectFilters } from '../data/projects'
import ProjectCard from './ProjectCard'
import ProjectDetailModal from './ProjectDetailModal'

export default function Projects({ effectsEnabled }) {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const visible = projects.filter(project => filter === 'All' || project.filter === filter)

  return (
    <section id="projects" className="section-padding mx-auto space-scene projects-section">
      <div className="section-heading split-heading" data-reveal="heading">
        <div><p className="eyebrow section-kicker">Mission Archive</p><h2>Selected Projects</h2></div>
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
      <LayoutGroup>
        <div className={filter === 'All' ? 'project-grid project-grid-all' : 'project-grid'}>
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map(project => <ProjectCard key={project.id} project={project} effectsEnabled={effectsEnabled} onOpen={setSelected} />)}
          </AnimatePresence>
        </div>
      </LayoutGroup>
      <AnimatePresence>
        {selected && <ProjectDetailModal key={selected.id} project={selected} effectsEnabled={effectsEnabled} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  )
}
