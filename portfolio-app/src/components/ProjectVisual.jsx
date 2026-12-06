import { useState } from 'react'
import { ArrowUpRight, Play } from 'lucide-react'

export default function ProjectVisual({ project }) {
  const [failed, setFailed] = useState(false)
  if (project.id === 'inazuma') return <a href={project.demoUrl} target="_blank" rel="noreferrer" className="project-preview video-preview" aria-label="Watch Inazuma Auto Farm video demo (opens in a new tab)">
    <div className="preview-topline"><span>Inazuma Auto Farm</span><ArrowUpRight size={16} aria-hidden="true" /></div>
    <div className="video-image">{!failed ? <img src={project.image} alt="Inazuma Auto Farm desktop automation demo thumbnail" width="480" height="360" loading="lazy" decoding="async" onError={() => setFailed(true)} /> : <div className="preview-fallback"><span className="mono">Python / OpenCV</span><strong>Inazuma<br /><em>Auto Farm</em></strong></div>}<span className="play-button"><Play size={21} fill="currentColor" aria-hidden="true" /></span></div>
    <div className="preview-caption"><span>Existing video demo</span><span>Python / Computer vision</span></div>
  </a>
  return <figure className="project-preview architecture-preview">
    <div className="preview-topline"><span>Chomthip Sport</span><span className="mono">System overview</span></div>
    <svg viewBox="0 0 600 350" role="img" aria-labelledby="commerce-title commerce-desc">
      <title id="commerce-title">Chomthip Sport architecture sketch</title><desc id="commerce-desc">The customer storefront and session-protected admin interface connect to an Express backend using MySQL and Multer image uploads.</desc>
      <g className="schematic-rules" fill="none"><path d="M80 95H240V175H340M80 255H240V175M440 175H520M390 205V270" /><circle cx="390" cy="175" r="48" /><path d="M48 40H552M48 310H552" strokeDasharray="3 7" /></g>
      <g className="schematic-boxes"><rect x="42" y="67" width="150" height="56" /><rect x="42" y="227" width="150" height="56" /><rect x="482" y="146" width="92" height="58" /><rect x="324" y="260" width="132" height="44" /></g>
      <g className="schematic-labels" textAnchor="middle"><text x="117" y="99">Storefront</text><text x="117" y="259">Admin interface</text><text x="390" y="171" className="schematic-core">Express</text><text x="390" y="190" className="schematic-small">Node.js</text><text x="528" y="180">MySQL</text><text x="390" y="287">Image uploads</text></g>
      <g className="schematic-annotations"><text x="42" y="55">CUSTOMER</text><text x="42" y="215">SESSION-AUTHENTICATED</text><text x="262" y="160">API</text><text x="404" y="239">MULTER</text></g>
      <g className="schematic-junctions"><circle cx="240" cy="175" r="4" /><circle cx="340" cy="175" r="4" /><circle cx="440" cy="175" r="4" /></g>
    </svg>
    <figcaption className="preview-caption"><span>Architecture sketch</span><span>Express / MySQL</span></figcaption>
  </figure>
}
