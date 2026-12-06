import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { X, ArrowUpRight } from 'lucide-react'

function DetailList({ title, items }) {
  return <section className="detail-section"><h3>{title}</h3><ul>{items.map(item => <li key={item}>{item}</li>)}</ul></section>
}

export default function ProjectDetailModal({ project, onClose }) {
  const dialogRef = useRef(null)
  const [imageFailed, setImageFailed] = useState(false)
  useEffect(() => {
    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    const dialog = dialogRef.current
    document.body.style.overflow = 'hidden'
    dialog.showModal()
    return () => {
      dialog.close()
      document.body.style.overflow = previousOverflow
      previousFocus?.focus({ preventScroll: true })
    }
  }, [])
  function handleKeyDown(event) {
    if (event.key !== 'Tab') return
    const elements = [...dialogRef.current.querySelectorAll('button, a[href], [tabindex="0"]')].filter(element => !element.disabled)
    const first = elements[0]
    const last = elements[elements.length - 1]
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
  }
  return createPortal(<dialog ref={dialogRef} onKeyDown={handleKeyDown} aria-labelledby="project-title" aria-describedby="project-overview" className="project-dialog" onCancel={event => { event.preventDefault(); onClose() }} onClick={event => {
    if (event.target !== event.currentTarget) return
    const rect = event.currentTarget.getBoundingClientRect()
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onClose()
  }}>
    <div className="dialog-header"><div><p className="eyebrow">{project.category} / {project.status}</p><h2 id="project-title">{project.title}</h2></div><button autoFocus onClick={onClose} className="icon-button" aria-label="Close project details"><X size={22} aria-hidden="true" /></button></div>
    <div className="dialog-content">
      <section className="detail-section"><h3>Overview</h3><p id="project-overview">{project.detailedDescription}</p></section>
      {project.metric && <div className="dialog-metric"><strong>{project.metric}</strong><p>{project.metricNote}</p></div>}
      {project.image && !imageFailed && <figure className="dialog-image"><img src={project.image} alt="Inazuma Auto Farm video demo thumbnail" width="480" height="360" onError={() => setImageFailed(true)} loading="lazy" /><figcaption>Preview from the desktop automation video demo.</figcaption></figure>}
      <section className="detail-section"><h3>Technology Stack</h3><div className="flex flex-wrap gap-2">{project.technologies.map(tech => <span key={tech} className="tech-badge">{tech}</span>)}</div></section>
      <div className="detail-columns"><DetailList title="Key Features" items={project.features} /><DetailList title="Technical Highlights" items={project.technicalHighlights} /></div>
      <DetailList title="My Role / Contributions" items={project.contributions} />
      {project.developmentApproach && <section className="development-note detail-section"><h3>Development Approach</h3><p>{project.developmentApproach}</p></section>}
      {(project.githubUrl || project.demoUrl) && <div className="flex flex-wrap gap-4">{project.githubUrl && <a className="btn-secondary" href={project.githubUrl} target="_blank" rel="noreferrer">View Code <ArrowUpRight size={16} aria-hidden="true" /></a>}{project.demoUrl && <a className="btn-primary" href={project.demoUrl} target="_blank" rel="noreferrer">{project.demoLabel} <ArrowUpRight size={16} aria-hidden="true" /></a>}</div>}
    </div>
  </dialog>, document.body)
}
