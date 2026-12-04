import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Download, ArrowUpRight, Orbit } from 'lucide-react'
import { uiTransition } from '../animation/transitions'
import useMediaQuery from '../animation/useMediaQuery'
import GithubIcon from './GithubIcon'
import SceneBoundary from './SceneBoundary'
import Starfield from './Starfield'

const OrbitalScene = lazy(() => import('./OrbitalScene'))

const cameraViews = [
  { id: 'orbit', label: 'Orbit', description: 'See the full planet, its rings, and its moon.' },
  { id: 'rings', label: 'Ring pass', description: 'Swing alongside the rings for a low-angle view.' },
  { id: 'clouds', label: 'Cloud tops', description: 'Move in close to the planet’s moving cloud bands.' },
]

export default function Hero({ effectsEnabled, flightRef }) {
  const heroRef = useRef(null)
  const [cameraView, setCameraView] = useState('orbit')
  const [sceneStarted, setSceneStarted] = useState(false)
  const [sceneVisible, setSceneVisible] = useState(false)
  const [sceneReady, setSceneReady] = useState(false)
  const [sceneFailed, setSceneFailed] = useState(false)
  const compact = useMediaQuery('(max-width: 51rem)')

  useEffect(() => {
    let inView = false
    function syncVisibility() {
      const visible = inView && !document.hidden
      setSceneVisible(visible)
      if (visible) setSceneStarted(true)
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .18
      syncVisibility()
    }, { rootMargin: '-64px 0px 0px', threshold: [0, .18] })
    observer.observe(heroRef.current)
    document.addEventListener('visibilitychange', syncVisibility)

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', syncVisibility)
    }
  }, [])

  const handleSceneFailure = useCallback(() => {
    setSceneFailed(true)
    setSceneReady(false)
  }, [])

  const use3D = effectsEnabled && !sceneFailed && sceneStarted && typeof window.WebGL2RenderingContext === 'function'
  const show3D = use3D && sceneReady
  const hover = effectsEnabled ? { y: -3 } : undefined
  const press = effectsEnabled ? { scale: .97 } : undefined

  return (
    <section ref={heroRef} id="hero" className="hero" data-camera-view={cameraView} aria-labelledby="hero-title">
      <Starfield effectsEnabled={effectsEnabled && !show3D} />
      <div className="hero-art" aria-hidden="true">
        <div className="hero-flight-spacer">
          <div className={show3D ? 'hero-flight webgl-ready' : 'hero-flight'}>
            <div className="planet-system">
              <div className="planet-orbit planet-orbit-outer" />
              <div className="planet-orbit planet-orbit-back" />
              <div className="hero-planet" />
              <div className="planet-orbit planet-orbit-front" />
              <div className="hero-moon" />
            </div>
            {use3D && (
              <div className="orbital-viewport">
                <SceneBoundary onFailure={handleSceneFailure}>
                  <Suspense fallback={null}>
                    <OrbitalScene cameraView={cameraView} flightRef={flightRef} running={sceneVisible} compact={compact} onReady={setSceneReady} onFailure={handleSceneFailure} />
                  </Suspense>
                </SceneBoundary>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="flight-halo" aria-hidden="true" />
      <div className="site-width hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-role"><Orbit size={17} aria-hidden="true" /> Software Engineering Student</p>
          <h1 id="hero-title"><span>Sorayut</span>{' '}<span>Udomkitkoson</span></h1>
          <p className="hero-intro">I build full-stack web apps, automate workflows with Python, and explore AI-assisted game development.</p>
          <div className="hero-actions">
            <motion.a id="hero-view-projects" className="btn-primary" href="#projects" whileHover={hover} whileTap={press} transition={uiTransition(effectsEnabled)}>View Projects <ArrowDown size={17} aria-hidden="true" /></motion.a>
            <motion.a id="hero-contact" className="btn-secondary" href="#contact" whileHover={hover} whileTap={press} transition={uiTransition(effectsEnabled)}>Contact Me <ArrowUpRight size={17} aria-hidden="true" /></motion.a>
          </div>
          <p className="hero-availability"><span aria-hidden="true" /> Available from January 2027</p>
        </div>
        <div className="orbit-console" aria-labelledby="orbit-controls-title">
          <h2 id="orbit-controls-title"><Orbit size={19} aria-hidden="true" /> Explore the planet</h2>
          <div className="orbit-presets" role="group" aria-label="Planet camera angle">
            {cameraViews.map(({ id, label }) => (
              <motion.button
                key={id}
                type="button"
                aria-pressed={cameraView === id}
                onClick={() => setCameraView(id)}
                whileTap={press}
                transition={uiTransition(effectsEnabled)}
              >
                {label}
              </motion.button>
            ))}
          </div>
          <p className="orbit-description" role="status">
            {cameraViews.find(view => view.id === cameraView).description}
          </p>
        </div>
        <div className="hero-footer">
          <a className="hero-scroll" href="#projects"><ArrowDown size={15} aria-hidden="true" /> Scroll to explore</a>
          <div className="hero-resources" aria-label="Portfolio resources" role="group">
            <a id="hero-github" href="https://github.com/iCopterr" target="_blank" rel="noreferrer"><GithubIcon size={17} /> GitHub</a>
            <a href="/resume.pdf" download="Sorayut-Udomkitkoson-Resume.pdf"><Download size={16} aria-hidden="true" /> Résumé</a>
            <a href="/cv.pdf" download="Sorayut-Udomkitkoson-CV.pdf"><Download size={16} aria-hidden="true" /> CV</a>
          </div>
        </div>
      </div>
    </section>
  )
}
