import { useState } from 'react'
import { ShoppingCart, ScanLine, PawPrint, Recycle, Activity, AudioLines, ArrowUpRight } from 'lucide-react'
import GithubIcon from './GithubIcon'

const icons = { ShoppingCart, ScanLine, PawPrint, Recycle, Activity, AudioLines }

function trackTilt(event) {
  if (event.pointerType !== 'mouse') return
  const card = event.currentTarget
  const { left, top, width, height } = card.getBoundingClientRect()
  const horizontal = (event.clientX - left) / width - .5
  const vertical = (event.clientY - top) / height - .5
  card.style.setProperty('--tilt-x', `${-vertical * 5}deg`)
  card.style.setProperty('--tilt-y', `${horizontal * 5}deg`)
}

function resetTilt({ currentTarget }) {
  currentTarget.style.removeProperty('--tilt-x')
  currentTarget.style.removeProperty('--tilt-y')
}

export default function ProjectCard({ project, onOpen }) {
  const Icon = icons[project.icon]
  const extraTechnologies = project.technologies.length - 4
  const [previewFailed, setPreviewFailed] = useState(false)
  const hasPreview = project.image && !previewFailed

  return (
    <article className={project.featured ? 'project-card project-card-featured' : 'project-card'} onPointerMove={trackTilt} onPointerLeave={resetTilt}>
      <div className={hasPreview ? 'project-card-header has-preview' : 'project-card-header'}>
        {hasPreview && <img className="project-preview" src={project.image} loading="lazy" alt={`Preview of ${project.title}`} onError={() => setPreviewFailed(true)} />}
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
        <button type="button" className="text-action" onClick={() => onOpen(project)} aria-label={`View details: ${project.title}`}>
          View Details <ArrowUpRight size={16} aria-hidden="true" />
        </button>
        {project.githubUrl && <a className="text-action text-action-muted" href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={`GitHub: ${project.title} (opens in a new tab)`}><GithubIcon size={15} /> GitHub</a>}
        {project.demoUrl && <a className="text-action text-action-muted" href={project.demoUrl} target="_blank" rel="noreferrer" aria-label={`${project.demoLabel}: ${project.title} (opens in a new tab)`}>{project.demoLabel} <ArrowUpRight size={15} aria-hidden="true" /></a>}
      </div>
    </article>
  )
}
