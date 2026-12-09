import { useEffect, useRef, useState } from 'react'
import Reveal from '../Reveal'
import { INSTAGRAM } from '../../data/contact'
import photo from '../../assets/halle-nacht.jpg'
import type { Qc1 } from './qc1Scene'
import s from './Showcase.module.css'

// three.js (~600 kB) lädt erst, wenn der Abschnitt in die Nähe kommt
export default function Showcase() {
  const wrap = useRef<HTMLElement>(null)
  const cv = useRef<HTMLCanvasElement>(null)
  const [state, setState] = useState<'wait' | 'ready' | 'failed'>('wait')
  useEffect(() => {
    const el = wrap.current!, still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#c5f82a'
    const canvas = cv.current!
    let scene: Qc1 | null = null, dead = false, lost = false, visible = false
    if (!('IntersectionObserver' in window)) { setState('failed'); return }
    // Vorladen 300px vor dem Abschnitt, gerendert wird nur, solange er wirklich sichtbar ist
    const preload = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      preload.disconnect()
      import('./qc1Scene')
        .then(m => m.startQc1(canvas, accent, still))
        .then(sc => {
          if (dead || lost) return sc.dispose()
          scene = sc; sc.setActive(visible); setState('ready')
        })
        .catch(() => { if (!dead) setState('failed') }) // kein WebGL: das Foto bleibt stehen
    }, { rootMargin: '300px 0px' })
    const render = new IntersectionObserver(([e]) => { visible = e.isIntersecting; scene?.setActive(visible) })
    // GPU weg während der Fahrt (Tab-Wechsel am Handy, Treiber-Reset): zurück aufs Foto
    const onLost = () => {
      if (dead || lost) return
      lost = true
      const sc = scene; scene = null; sc?.dispose()
      setState('failed')
    }
    canvas.addEventListener('webglcontextlost', onLost)
    preload.observe(el); render.observe(el)
    return () => {
      dead = true; preload.disconnect(); render.disconnect()
      canvas.removeEventListener('webglcontextlost', onLost); scene?.dispose()
    }
  }, [])

  return (
    <section ref={wrap} id="projekt" className={s.show} data-state={state}>
      <img className={s.poster} src={photo} alt="" loading="lazy" />
      <canvas ref={cv} className={s.cv} aria-hidden="true" />
      <div className={`wrap ${s.text}`}>
        <Reveal>
          <p className={s.kicker}>Projekt im Fokus</p>
          <h2 className="h2">UL QC 1</h2>
          <p className={s.p}>Porsche 911 (997) von CK Performance: tief, breit, mit großem Heckflügel.{state !== 'failed' && ' Hier als 3D-Modell auf nächtlicher Fahrt.'}</p>
          <a className={s.link} href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Mehr Projekte auf Instagram</a>
        </Reveal>
      </div>
      <p className={s.note}>{state === 'failed' ? 'Foto: UL QC 1 vor der Halle' : 'Vereinfachtes 3D-Modell'}</p>
    </section>
  )
}
