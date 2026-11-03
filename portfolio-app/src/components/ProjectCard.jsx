import { motion } from 'framer-motion'
import { ShoppingCart, ScanLine, PawPrint, Recycle, Activity, AudioLines, ArrowUpRight } from 'lucide-react'
const icons = { ShoppingCart, ScanLine, PawPrint, Recycle, Activity, AudioLines }

export default function ProjectCard({ project, onOpen, index }) {
  const Icon = icons[project.icon]
  return (
    <motion.article initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.04 }} className={`glass rounded-2xl overflow-hidden flex flex-col shadow-card ${project.featured ? 'border-accent-violet/40' : ''}`}>
      <div className={`h-1 bg-gradient-to-r ${project.featured ? 'from-accent-purple to-accent-pink' : 'from-accent-purple/40 to-accent-cyan/30'}`} />
      <div className="p-6 flex flex-col flex-1 gap-4">
        <div className="flex items-center justify-between gap-3">
          <div className="w-11 h-11 rounded-xl bg-accent-purple/10 text-accent-violet flex items-center justify-center"><Icon size={23} aria-hidden="true" /></div>
          {project.metric ? <span className="rounded-full border border-accent-violet/40 bg-accent-purple/15 px-3 py-1 text-sm text-violet-200 font-semibold">{project.metric}</span> : project.featured && <span className="text-xs font-mono uppercase tracking-widest text-accent-violet">Featured</span>}
        </div>
        <div><p className="text-xs text-text-secondary mb-2">{project.category}</p><h3 className="text-lg font-bold leading-snug">{project.title}</h3></div>
        <p className="text-sm text-text-secondary leading-relaxed flex-1">{project.shortDescription}</p>
        <div className="flex flex-wrap gap-2">{project.technologies.slice(0, 4).map(t => <span className="tech-badge" key={t}>{t}</span>)}{project.technologies.length > 4 && <span className="tech-badge">+{project.technologies.length - 4}</span>}</div>
        <p className="text-xs text-text-secondary">{project.status}</p>
        <div className="flex flex-wrap items-center gap-3 border-t border-bg-border pt-4">
          <button className="btn-primary" onClick={() => onOpen(project)} aria-label={`View details: ${project.title}`}>View Details <ArrowUpRight size={15} aria-hidden="true" /></button>
          {project.demoUrl && <a className="text-sm font-medium text-violet-300 hover:text-white" href={project.demoUrl} target="_blank" rel="noreferrer" aria-label={`${project.demoLabel}: ${project.title} (opens in a new tab)`}>{project.demoLabel} ↗</a>}
        </div>
      </div>
    </motion.article>
  )
}
