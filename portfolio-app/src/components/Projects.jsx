import { useState } from 'react'
import { motion } from 'framer-motion'
import { projects, projectFilters } from '../data/projects'
import ProjectCard from './ProjectCard'
import ProjectDetailModal from './ProjectDetailModal'

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const visible = projects.filter(p => filter === 'All' || p.filter === filter)
  return <section id="projects" className="section-padding max-w-6xl mx-auto">
    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
      <p className="font-mono text-accent-violet text-sm uppercase tracking-widest mb-3">What I’ve built</p>
      <h2 className="text-4xl md:text-5xl font-extrabold mb-4">Projects</h2>
      <p className="text-text-secondary max-w-xl mx-auto">Practical software across web, automation, games, and mobile. Explore the systems, tools, and decisions behind each project.</p>
      <div className="mx-auto mt-6 w-16 h-1 rounded-full bg-gradient-to-r from-accent-purple to-accent-pink" />
    </motion.div>
    <div role="group" aria-label="Filter projects by category" className="flex flex-wrap justify-center gap-2 mb-6">{projectFilters.map(f => <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)} className={`rounded-full px-4 py-2 text-sm border transition-colors ${filter === f ? 'bg-accent-purple text-white border-accent-violet' : 'border-bg-border text-text-secondary hover:border-accent-violet hover:text-white'}`}>{f}</button>)}</div>
    <p aria-live="polite" aria-atomic="true" className="text-text-secondary text-xs mb-5">{visible.length} {visible.length === 1 ? 'project' : 'projects'} · {filter}</p>
    <div className="grid gap-6 md:grid-cols-2">{visible.map((project, index) => <ProjectCard key={project.id} project={project} index={index} onOpen={setSelected} />)}</div>
    {selected && <ProjectDetailModal key={selected.id} project={selected} onClose={() => setSelected(null)} />}
  </section>
}
