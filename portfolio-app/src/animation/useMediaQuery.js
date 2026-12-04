import { useCallback, useSyncExternalStore } from 'react'

export default function useMediaQuery(query, fallback = false) {
  const subscribe = useCallback(onChange => {
    const preference = window.matchMedia(query)
    preference.addEventListener('change', onChange)
    return () => preference.removeEventListener('change', onChange)
  }, [query])

  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => fallback)
}
