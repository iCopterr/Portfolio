import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

function scrollTimeline(trigger, start, end) {
  return gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger, start, end, scrub: true },
  })
}

function choreographSection(section) {
  const heading = section.querySelector('.section-heading')
  if (!heading) return

  const title = heading.querySelector('h2')
  const support = heading.querySelectorAll('.section-kicker, :scope > p:not(.section-kicker)')
  const reveal = scrollTimeline(heading, 'top 94%', 'top 58%')

  if (support.length) reveal.from(support, { opacity: .68, y: 12, duration: .55, stagger: .1 }, 0)
  if (title) {
    reveal.from(title, {
      y: 24,
      opacity: .72,
      clipPath: 'inset(-12% -1% 21% -1%)',
      duration: .8,
    }, .1)
  }

  scrollTimeline(section, 'top bottom', 'bottom top')
    .fromTo(section, { '--scene-drift': .8 }, { '--scene-drift': -.8, duration: 1 })

  for (const panel of section.querySelectorAll('[data-reveal="panel"], [data-reveal="aside"], [data-reveal="milestone"]')) {
    const effect = panel.dataset.reveal
    const start = effect === 'aside' ? { x: -18, opacity: .77 } : { y: 20, scale: .98, opacity: .77 }
    scrollTimeline(panel, 'top 96%', 'top 69%').from(panel, { ...start, duration: 1 })
  }
}

function setupPointer(hero, signal) {
  const halo = hero.querySelector('.flight-halo')
  const moveX = gsap.quickTo(signal, 'x', { duration: .65, ease: 'expo.out' })
  const moveY = gsap.quickTo(signal, 'y', { duration: .65, ease: 'expo.out' })
  const haloX = gsap.quickTo(halo, 'x', { duration: .55, ease: 'power2.out' })
  const haloY = gsap.quickTo(halo, 'y', { duration: .55, ease: 'power2.out' })
  const revealHalo = gsap.to(halo, { opacity: .72, duration: .4, ease: 'sine.inOut', paused: true })

  function onPointer(event) {
    if (event.pointerType !== 'mouse') return
    const rect = hero.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    moveX(x / rect.width * 2 - 1)
    moveY(y / rect.height * 2 - 1)
    haloX(x)
    haloY(y)
    revealHalo.play()
  }

  function resetPointer() {
    moveX(0)
    moveY(0)
    revealHalo.reverse()
  }

  hero.addEventListener('pointermove', onPointer, { passive: true })
  hero.addEventListener('pointerleave', resetPointer)
  return () => {
    hero.removeEventListener('pointermove', onPointer)
    hero.removeEventListener('pointerleave', resetPointer)
  }
}

export function startSpaceMotion(main, flight) {
  const hero = main.querySelector('.hero')
  const lenis = new Lenis({
    autoRaf: false,
    anchors: false,
    syncTouch: false,
    duration: .85,
    easing: value => 1 - Math.pow(1 - value, 3),
  })
  const tick = seconds => lenis.raf(seconds * 1000)
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(tick)

  const context = gsap.context(() => {
    if (window.scrollY < hero.clientHeight * .35) {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.hero-role', { opacity: .45, y: 14, duration: .55 })
        .from('.hero h1 > span', { opacity: .62, yPercent: 24, duration: .85, stagger: .095 }, .06)
        .from('.hero-intro, .hero-actions, .hero-availability', { opacity: .64, y: 14, duration: .55, stagger: .085 }, .27)
        .from('.hero-footer', { opacity: .7, y: 10, duration: .52 }, .51)
    }

    scrollTimeline(hero, 'top top', 'bottom 36%')
      .to(flight, { travel: 1, duration: 1 }, 0)
      .to(hero, { '--flight-progress': 1, duration: 1 }, 0)

    main.querySelectorAll('.space-scene').forEach(choreographSection)

    const timeline = main.querySelector('.timeline')
    scrollTimeline(timeline, 'top 85%', 'bottom 44%')
      .fromTo(timeline, { '--route-progress': .08 }, { '--route-progress': 1, duration: 1 })

    const station = main.querySelector('.station-display')
    scrollTimeline(station, 'top 94%', 'bottom 42%')
      .fromTo(station.querySelector('i'), { rotate: -44 }, { rotate: 31, duration: 1 })

    const constellation = main.querySelector('.skill-orbits')
    scrollTimeline(constellation, 'top 93%', 'bottom 45%')
      .fromTo(constellation.querySelector('i'), { x: -52, y: 24 }, { x: 0, y: -20, duration: 1 })

    const radar = main.querySelector('.contact-radar')
    scrollTimeline(radar.closest('section'), 'top 92%', 'bottom bottom')
      .fromTo(radar.querySelector('span'), { rotate: -90 }, { rotate: 140, duration: 1 })
  }, main)

  const responsive = gsap.matchMedia()
  responsive.add('(min-width: 64rem) and (hover: hover) and (pointer: fine)', () => {
    ScrollTrigger.create({
      trigger: hero,
      start: 'top top',
      end: 'bottom 52%',
      pin: hero.querySelector('.hero-flight'),
      pinSpacer: hero.querySelector('.hero-flight-spacer'),
      pinSpacing: false,
      pinType: 'transform',
    })
  }, main)
  responsive.add('(hover: hover) and (pointer: fine)', () => setupPointer(hero, flight), main)

  let refreshFrame = 0
  const resize = new ResizeObserver(() => {
    cancelAnimationFrame(refreshFrame)
    refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh())
  })
  resize.observe(main)
  ScrollTrigger.sort()
  ScrollTrigger.refresh()

  return () => {
    resize.disconnect()
    cancelAnimationFrame(refreshFrame)
    responsive.revert()
    context.revert()
    gsap.ticker.remove(tick)
    lenis.off('scroll', ScrollTrigger.update)
    lenis.destroy()
    flight.x = 0
    flight.y = 0
    flight.travel = 0
  }
}
