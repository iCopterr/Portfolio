import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

// The four orbital nodes correspond to the portfolio's real areas of work.
export default function OrbitalDiagram() {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const rotation = useTransform(scrollYProgress, [0, 1], [-9, 16])
  return <figure ref={ref} className="observatory">
    <div className="diagram-heading"><span className="eyebrow">Areas of exploration</span><span className="diagram-cross" aria-hidden="true">+</span></div>
    <svg className="orbit-diagram" viewBox="0 0 520 520" role="img" aria-labelledby="orbit-title orbit-desc">
      <title id="orbit-title">An orbit of engineering interests</title>
      <desc id="orbit-desc">Backend and full stack development connected with web applications, Python automation, game systems, and mobile development.</desc>
      <defs><pattern id="diagram-grid" width="52" height="52" patternUnits="userSpaceOnUse"><path d="M 52 0 L 0 0 0 52" fill="none" stroke="currentColor" strokeWidth="0.6" /></pattern></defs>
      <rect x="26" y="26" width="468" height="468" fill="url(#diagram-grid)" className="orbit-grid" />
      <g className="orbit-construction" fill="none">
        <circle cx="260" cy="260" r="202" strokeDasharray="2 9" />
        <path d="M260 18V502M18 260H502" strokeDasharray="4 7" />
        <path d="M30 45V30H45M475 30H490V45M490 475V490H475M45 490H30V475" />
      </g>
      <motion.g style={{ rotate: reduced ? 0 : rotation, transformOrigin: '260px 260px' }} className="orbital-paths" fill="none">
        <ellipse cx="260" cy="260" rx="204" ry="102" transform="rotate(-35 260 260)" />
        <ellipse cx="260" cy="260" rx="204" ry="102" transform="rotate(35 260 260)" />
        <ellipse cx="260" cy="260" rx="92" ry="202" transform="rotate(8 260 260)" />
        <circle cx="97" cy="154" r="5" className="orbit-node" />
        <circle cx="406" cy="151" r="5" className="orbit-node orbit-node-amber" />
        <circle cx="397" cy="373" r="5" className="orbit-node" />
        <circle cx="119" cy="375" r="5" className="orbit-node" />
      </motion.g>
      <circle cx="260" cy="260" r="62" className="orbit-core" />
      <circle cx="260" cy="260" r="71" className="orbit-core-rule" fill="none" />
      <text x="260" y="257" className="orbit-initials" textAnchor="middle">SU</text>
      <text x="260" y="278" className="orbit-core-label" textAnchor="middle">ENGINEERING</text>
      <g className="orbit-labels"><text x="40" y="128">01 / WEB</text><text x="356" y="124">02 / AUTOMATION</text><text x="367" y="415">03 / GAMES</text><text x="40" y="414">04 / MOBILE</text></g>
    </svg>
    <figcaption><span>Backend &amp; full stack</span><span className="diagram-note">An interconnected practice</span></figcaption>
  </figure>
}
