import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { X, ExternalLink } from 'lucide-react'

function DetailList({ title, items }) {
  return <section><h3 className="text-lg font-semibold mb-3">{title}</h3><ul className="list-disc pl-5 space-y-2 text-sm text-text-secondary leading-relaxed">{items.map(item => <li key={item}>{item}</li>)}</ul></section>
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
    const elements = [...dialogRef.current.querySelectorAll('button, a[href], [tabindex="0"]')].filter(el => !el.disabled)
    const first = elements[0]
    const last = elements[elements.length - 1]
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
  }
  return createPortal(
    <dialog onKeyDown={handleKeyDown} ref={dialogRef} aria-labelledby="project-title" aria-describedby="project-overview" className="project-dialog" onCancel={e => { e.preventDefault(); onClose() }} onClick={e => { if (e.target === e.currentTarget) { const r = e.currentTarget.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) onClose() } }}>
      <div className="sticky top-0 z-10 flex items-start justify-between gap-4 p-6 border-b border-bg-border bg-bg-card">
        <div><p className="text-xs text-violet-300 mb-2">{project.category} · {project.status}</p><h2 id="project-title" className="text-xl md:text-2xl font-bold">{project.title}</h2></div>
        <button autoFocus onClick={onClose} className="shrink-0 p-2 rounded-lg hover:bg-bg-border" aria-label="Close project details"><X size={22} /></button>
      </div>
      <div className="p-6 md:p-8 space-y-8">
        <section><h3 className="text-lg font-semibold mb-3">Overview</h3><p id="project-overview" className="text-text-secondary text-sm leading-relaxed">{project.detailedDescription}</p></section>
        {project.metric && <div className="rounded-xl border border-accent-violet/30 bg-accent-purple/10 p-4"><p className="text-2xl font-bold text-violet-200">{project.metric}</p><p className="text-xs text-text-secondary mt-1">{project.metricNote}</p></div>}
        {project.image && !imageFailed && <figure><img src={project.image} alt="Inazuma Auto Farm video demo thumbnail" onError={() => setImageFailed(true)} className="w-full max-h-72 object-contain rounded-xl bg-bg-primary" loading="lazy" /><figcaption className="text-xs text-text-secondary mt-2">Preview from the desktop automation video demo.</figcaption></figure>}
        <section><h3 className="text-lg font-semibold mb-3">Technology Stack</h3><div className="flex flex-wrap gap-2">{project.technologies.map(t => <span key={t} className="tech-badge">{t}</span>)}</div></section>
        <div className="grid sm:grid-cols-2 gap-8"><DetailList title="Key Features" items={project.features} /><DetailList title="Technical Highlights" items={project.technicalHighlights} /></div>
        <DetailList title="My Role / Contributions" items={project.contributions} />
        {project.developmentApproach && <section className="glass rounded-xl p-5"><h3 className="font-semibold mb-2">Development Approach</h3><p className="text-sm text-text-secondary leading-relaxed">{project.developmentApproach}</p></section>}
        {(project.githubUrl || project.demoUrl) && <div className="flex flex-wrap gap-3">{project.githubUrl && <a className="btn-secondary" href={project.githubUrl} target="_blank" rel="noreferrer">View Code <ExternalLink size={15} /></a>}{project.demoUrl && <a className="btn-primary" href={project.demoUrl} target="_blank" rel="noreferrer">{project.demoLabel} <ExternalLink size={15} /></a>}</div>}
      </div>
    </dialog>, document.body
  )
}
