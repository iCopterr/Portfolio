import { useEffect } from 'react'

export default function useSpaceMotion(mainRef, flightRef, enabled) {
  useEffect(() => {
    if (!enabled) return

    let cancelled = false
    let dispose
    import('./spaceTimeline').then(({ startSpaceMotion }) => {
      if (!cancelled) dispose = startSpaceMotion(mainRef.current, flightRef.current)
    }).catch(error => {
      if (!cancelled) console.error('Unable to start portfolio motion.', error)
    })

    return () => {
      cancelled = true
      dispose?.()
    }
  }, [enabled, flightRef, mainRef])
}
