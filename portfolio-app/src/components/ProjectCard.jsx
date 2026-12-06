import { ArrowUpRight, Plus } from 'lucide-react'
import ProjectVisual from './ProjectVisual'

export default function ProjectCard({ project, onOpen, index }) {
  const [name, subtitle] = project.title.split(' — ')
  return <article className={`project-entry ${project.featured ? `featured-project featured-${project.id}` : 'compact-project'}`}>
    {project.featured && <ProjectVisual project={project} />}
    <div className="project-body">
      <div className="project-meta"><span className="mono">{String(index + 1).padStart(2, '0')} / {project.featured ? 'Featured project' : project.filter}</span><span className="project-status">{project.status}</span></div>
      <h3><button onClick={() => onOpen(project)} aria-label={`View details: ${project.title}`}>{name}<ArrowUpRight className="project-title-arrow" size={25} aria-hidden="true" /></button></h3>
      {subtitle && <p className="project-subtitle">{subtitle}</p>}
      <p className="project-description">{project.shortDescription}</p>
      {project.metric && <p className="project-metric"><strong>{project.metric}</strong><span>{project.metricNote}</span></p>}
      {project.featured && <p className="project-contribution"><span className="eyebrow">My contribution</span>{project.contributions[0]}</p>}
      <ul className="project-technologies" aria-label="Technologies">{project.technologies.map(tech => <li key={tech}>{tech}</li>)}</ul>
      <div className="project-links"><button className="text-link" onClick={() => onOpen(project)} aria-label={`View details: ${project.title}`}>View Details <Plus size={16} aria-hidden="true" /></button>{project.githubUrl && <a className="subtle-link" href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={`View code: ${project.title} (opens in a new tab)`}>View Code <ArrowUpRight size={15} aria-hidden="true" /></a>}{project.demoUrl && <a className="subtle-link" href={project.demoUrl} target="_blank" rel="noreferrer" aria-label={`${project.demoLabel}: ${project.title} (opens in a new tab)`}>{project.demoLabel} <ArrowUpRight size={15} aria-hidden="true" /></a>}</div>
    </div>
  </article>
}
