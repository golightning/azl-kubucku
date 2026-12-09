import { useLayoutEffect, useRef, useState } from 'react'

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Blendet ein Element beim ersten Erscheinen ein. Grundzustand ist sichtbar:
 * versteckt wird nur, wenn Beobachten und Animation erlaubt sind und kein Fehler auftritt.
 * Liefert Ref und Klasse ('' | 'reveal-pre' | 'reveal-in').
 */
export default function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [cls, setCls] = useState('')
  useLayoutEffect(() => {
    const el = ref.current
    try {
      if (!el || reduceMotion() || !('IntersectionObserver' in window)) { setCls('reveal-in'); return }
      const io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) { setCls('reveal-in'); io.disconnect() }
      }, { rootMargin: '0px 0px -10% 0px' })
      io.observe(el)
      setCls(c => (c === 'reveal-in' ? c : 'reveal-pre'))
      return () => io.disconnect()
    } catch {
      setCls('reveal-in')
    }
  }, [])
  return [ref, cls] as const
}
