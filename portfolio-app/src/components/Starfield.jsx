import { useEffect, useRef } from 'react'

export default function Starfield({ effectsEnabled }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    if (!context) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const precisePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const hero = canvas.closest('section')
    let seed = 729
    const random = () => {
      seed = (seed * 48271) % 2147483647
      return seed / 2147483647
    }
    const stars = Array.from({ length: 145 }, () => ({
      x: random(),
      y: random(),
      size: .45 + random() * 1.3,
      depth: .25 + random() * .75,
      light: .18 + random() * .64,
    }))
    let width = 1
    let height = 1
    let pointerX = 0
    let pointerY = 0
    let offsetX = 0
    let offsetY = 0
    let frame = 0
    let visible = true
    let lastDraw = -Infinity

    function resizeCanvas() {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.max(1, Math.round(width * ratio))
      canvas.height = Math.max(1, Math.round(height * ratio))
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      drawStars(0)
    }

    function drawStars(time) {
      context.clearRect(0, 0, width, height)
      const drift = time * .005
      const count = width < 700 ? 78 : stars.length

      for (let index = 0; index < count; index++) {
        const star = stars[index]
        const x = ((star.x * width + drift * star.depth + offsetX * star.depth) % width + width) % width
        const y = star.y * height + offsetY * star.depth
        context.globalAlpha = star.light
        context.fillStyle = star.depth > .75 ? '#c3eeff' : '#bcb8ff'
        context.fillRect(x, y, star.size, star.size)
      }
    }

    function resetPointer() {
      pointerX = 0
      pointerY = 0
    }

    function trackPointer(event) {
      if (!precisePointer.matches || event.pointerType !== 'mouse' || !effectsEnabled || reducedMotion.matches) return
      pointerX = (event.clientX / window.innerWidth - .5) * 32
      pointerY = (event.clientY / window.innerHeight - .5) * 22
    }

    function animate(time) {
      if (time - lastDraw >= 32) {
        lastDraw = time
        offsetX += (pointerX - offsetX) * .14
        offsetY += (pointerY - offsetY) * .14
        hero.style.setProperty('--pointer-x', `${offsetX.toFixed(2)}px`)
        hero.style.setProperty('--pointer-y', `${offsetY.toFixed(2)}px`)
        drawStars(time)
      }
      frame = requestAnimationFrame(animate)
    }

    function syncAnimation() {
      cancelAnimationFrame(frame)
      const active = visible && !document.hidden && effectsEnabled && !reducedMotion.matches
      hero.classList.toggle('hero-active', active)
      if (active) {
        frame = requestAnimationFrame(animate)
      } else if (reducedMotion.matches || !effectsEnabled) {
        resetPointer()
        offsetX = 0
        offsetY = 0
        hero.style.removeProperty('--pointer-x')
        hero.style.removeProperty('--pointer-y')
        drawStars(0)
      }
    }

    const resize = new ResizeObserver(resizeCanvas)
    resize.observe(canvas)
    resizeCanvas()

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .18
      syncAnimation()
    }, { rootMargin: '-64px 0px 0px', threshold: [0, .18] })
    observer.observe(hero)
    reducedMotion.addEventListener('change', syncAnimation)
    document.addEventListener('visibilitychange', syncAnimation)
    hero.addEventListener('pointermove', trackPointer)
    hero.addEventListener('pointerleave', resetPointer)
    syncAnimation()

    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      observer.disconnect()
      hero.classList.remove('hero-active')
      reducedMotion.removeEventListener('change', syncAnimation)
      document.removeEventListener('visibilitychange', syncAnimation)
      hero.removeEventListener('pointermove', trackPointer)
      hero.removeEventListener('pointerleave', resetPointer)
    }
  }, [effectsEnabled])

  return <canvas className="starfield" ref={canvasRef} aria-hidden="true" />
}
