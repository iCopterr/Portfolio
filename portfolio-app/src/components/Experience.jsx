import { motion } from 'framer-motion'
import { BriefcaseBusiness, Terminal } from 'lucide-react'
const responsibilities = ['Diagnosed and resolved software-related problems and assisted with hardware troubleshooting.', 'Prepared computers and equipment for users.', 'Handled equipment issuance, returns, and handovers.', 'Supported day-to-day IT operations and general technical support.']
export default function Experience() {
  return <section id="experience" className="section-padding max-w-6xl mx-auto">
    <div className="text-center mb-12"><p className="font-mono text-accent-violet text-sm tracking-widest uppercase mb-3">Learning in practice</p><h2 className="text-4xl md:text-5xl font-extrabold">Work Experience</h2><div className="mx-auto mt-6 w-16 h-1 rounded-full bg-gradient-to-r from-accent-purple to-accent-pink" /></div>
    <motion.article initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass rounded-2xl p-6 md:p-8 border-l-2 border-l-accent-violet">
      <div className="flex flex-col sm:flex-row sm:justify-between gap-4 mb-6"><div className="flex gap-4"><BriefcaseBusiness className="text-accent-violet shrink-0" aria-hidden="true" /><div><h3 className="text-xl font-bold">IT Support Intern</h3><p className="text-violet-300 mt-1">LINE BK</p></div></div><p className="text-sm text-text-secondary"><time dateTime="2026-05-25">May 25</time> – <time dateTime="2026-07-31">July 31, 2026</time></p></div>
      <p className="text-text-secondary leading-relaxed mb-6">Gained practical experience supporting IT operations, troubleshooting computer systems, preparing devices, and helping manage equipment throughout its lifecycle.</p>
      <div className="rounded-xl bg-accent-purple/10 border border-accent-purple/25 p-5 mb-6"><p className="font-semibold flex items-center gap-2 mb-2"><Terminal size={18} className="text-accent-violet" aria-hidden="true" /> Computer setup automation</p><p className="text-sm text-text-secondary">Created Windows Batch scripts to assist with computer setup and configuration.</p></div>
      <ul className="list-disc pl-5 space-y-2 text-sm text-text-secondary mb-6">{responsibilities.map(r => <li key={r}>{r}</li>)}</ul>
      <div className="flex flex-wrap gap-2">{['Windows Batch Scripting','IT Support','Hardware Troubleshooting','Software Troubleshooting','Computer Setup','Technical Problem-Solving','IT Asset Management'].map(s => <span className="tech-badge" key={s}>{s}</span>)}</div>
    </motion.article>
  </section>
}
