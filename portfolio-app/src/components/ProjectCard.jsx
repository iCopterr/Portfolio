import { forwardRef, useState } from 'react'
import { motion, useIsPresent, useMotionValue, useSpring } from 'framer-motion'
import { ShoppingCart, ScanLine, PawPrint, Recycle, Activity, AudioLines, ArrowUpRight } from 'lucide-react'
import { uiTransition } from '../animation/transitions'
import GithubIcon from './GithubIcon'

const icons = { ShoppingCart, ScanLine, PawPrint, Recycle, Activity, AudioLines }
const tiltSpring = { stiffness: 240, damping: 25, mass: .62 }

const ProjectCard = forwardRef(function ProjectCard({ project, onOpen, effectsEnabled }, ref) {
  const Icon = icons[project.icon]
  const extraTechnologies = project.technologies.length - 4
  const [previewFailed, setPreviewFailed] = useState(false)
  const hasPreview = project.image && !previewFailed
  const isPresent = useIsPresent()
  const pitch = useMotionValue(0)
  const yaw = useMotionValue(0)
  const rotateX = useSpring(pitch, tiltSpring)
  const rotateY = useSpring(yaw, tiltSpring)

  function trackTilt(event) {
    if (!effectsEnabled || event.pointerType !== 'mouse') return
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    pitch.set(-((event.clientY - top) / height - .5) * 10)
    yaw.set(((event.clientX - left) / width - .5) * 10)
  }

  function resetTilt() {
    pitch.set(0)
    yaw.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className={project.featured ? 'project-slot project-slot-featured' : 'project-slot'}
      inert={!isPresent}
      onPointerMove={trackTilt}
      onPointerLeave={resetTilt}
      layout={effectsEnabled ? 'position' : false}
      initial={effectsEnabled ? { opacity: 0, y: 14 } : false}
      animate={{ opacity: 1, y: 0 }}
      exit={effectsEnabled ? { opacity: 0, y: -8, scale: .97 } : undefined}
      transition={uiTransition(effectsEnabled, .28)}
    >
      <motion.article
        className={project.featured ? 'project-card project-card-featured' : 'project-card'}
        whileHover={effectsEnabled ? { y: -4 } : undefined}
        transition={uiTransition(effectsEnabled)}
        style={effectsEnabled ? { rotateX, rotateY, transformPerspective: 850 } : undefined}
      >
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
          <motion.button type="button" className="text-action" whileTap={effectsEnabled ? { scale: .95 } : undefined} onClick={() => onOpen(project)} aria-label={`View details: ${project.title}`}>
            View Details <ArrowUpRight size={16} aria-hidden="true" />
          </motion.button>
          {project.githubUrl && <a className="text-action text-action-muted" href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={`GitHub: ${project.title} (opens in a new tab)`}><GithubIcon size={15} /> GitHub</a>}
          {project.demoUrl && <a className="text-action text-action-muted" href={project.demoUrl} target="_blank" rel="noreferrer" aria-label={`${project.demoLabel}: ${project.title} (opens in a new tab)`}>{project.demoLabel} <ArrowUpRight size={15} aria-hidden="true" /></a>}
        </div>
      </motion.article>
    </motion.div>
  )
})

export default ProjectCard
