import { ShoppingCart, ScanLine, PawPrint, Recycle, Activity, AudioLines, ArrowUpRight } from 'lucide-react'

const icons = { ShoppingCart, ScanLine, PawPrint, Recycle, Activity, AudioLines }

export default function ProjectCard({ project, onOpen }) {
  const Icon = icons[project.icon]
  const extraTechnologies = project.technologies.length - 4

  return (
    <article className={project.featured ? 'project-card project-card-featured' : 'project-card'}>
      <div className="project-card-header">
        <span className="project-symbol" aria-hidden="true"><Icon size={28} /></span>
        {project.metric && <span className="project-metric">{project.metric}</span>}
      </div>
      <div>
        <p className="eyebrow project-category">{project.category}</p>
        <h3>{project.title}</h3>
      </div>
      <p className="project-summary">{project.shortDescription}</p>
      <div className="flex flex-wrap gap-2">
        {project.technologies.slice(0, 4).map(technology => <span className="tech-badge" key={technology}>{technology}</span>)}
        {extraTechnologies > 0 && <span className="tech-badge" aria-label={`${extraTechnologies} more technologies`}>+{extraTechnologies}</span>}
      </div>
      <p className="project-status">{project.status}</p>
      <div className="project-card-actions">
        <button className="text-action" onClick={() => onOpen(project)} aria-label={`View details: ${project.title}`}>
          View Details <ArrowUpRight size={16} aria-hidden="true" />
        </button>
        {project.demoUrl && (
          <a className="text-action text-action-muted" href={project.demoUrl} target="_blank" rel="noreferrer" aria-label={`${project.demoLabel}: ${project.title} (opens in a new tab)`}>
            {project.demoLabel} <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  )
}
