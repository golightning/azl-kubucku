// Credit-Leiste unter dem Footer. Mit Maus: Lichtbögen (Gewitter). Touch: Blitzschlag beim Reinscrollen.
import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { Bolt, LS_URL, OutArrow } from './bolt'
import s from './Credit.module.css'

const NAME = 'Lightning Solutions'
const LEAD = 'Diese Website wurde entwickelt von'
const FINE = '(hover: hover) and (pointer: fine)'
const REDUCE = '(prefers-reduced-motion: reduce)'

function useMedia(q: string) {
  const [on, setOn] = useState(() => window.matchMedia(q).matches)
  useEffect(() => {
    const mq = window.matchMedia(q), f = () => setOn(mq.matches)
    if (typeof mq.addEventListener !== 'function') return // alte Browser: Wert vom Laden bleibt
    mq.addEventListener('change', f)
    return () => mq.removeEventListener('change', f)
  }, [q])
  return on
}

/** Zickzack per Mittelpunktverschiebung; h hält den Bogen innerhalb der Leiste */
function jag(x1: number, y1: number, x2: number, y2: number, d: number, h: number, out: number[][]) {
  if (d < 3) { out.push([x2, y2]); return }
  const mx = (x1 + x2) / 2 + (Math.random() - 0.5) * d
  const my = Math.min(h - 4, Math.max(4, (y1 + y2) / 2 + (Math.random() - 0.5) * d))
  jag(x1, y1, mx, my, d / 2, h, out)
  jag(mx, my, x2, y2, d / 2, h, out)
}

/** Desktop: Lichtbögen springen vom Blitz zum Zeiger; ohne Zeiger entlädt sich die Leiste ab und zu auf den Namen */
function Storm({ still }: { still: boolean }) {
  const wrap = useRef<HTMLElement>(null)
  const cv = useRef<HTMLCanvasElement>(null)
  const src = useRef<HTMLSpanElement>(null)
  const link = useRef<HTMLAnchorElement>(null)
  const state = useRef({ hot: false, px: 0, py: 0 })
  useEffect(() => {
    const c = cv.current!, el = wrap.current!, ctx = c.getContext('2d')
    // ohne diese APIs oder bei weniger Bewegung steht die Leiste statisch: Text und Link ohne Effekt
    if (!ctx || still || !('ResizeObserver' in window) || !('IntersectionObserver' in window)) return
    let raf = 0, last = 0, idleAt = Infinity, flashUntil = 0, visible = false
    const fit = () => { const r = el.getBoundingClientRect(), d = Math.min(devicePixelRatio, 2); c.width = r.width * d; c.height = r.height * d; ctx.setTransform(d, 0, 0, d, 0, 0) }
    const ro = new ResizeObserver(fit); ro.observe(el); fit()
    const arc = (x1: number, y1: number, x2: number, y2: number, w: number) => {
      const pts: number[][] = [[x1, y1]]
      jag(x1, y1, x2, y2, Math.min(Math.hypot(x2 - x1, y2 - y1) / 3, 60), c.clientHeight, pts)
      ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
      ctx.shadowColor = '#a77bff'; ctx.shadowBlur = 18
      ctx.strokeStyle = 'rgba(167,123,255,.55)'; ctx.lineWidth = w * 3; ctx.stroke()
      ctx.shadowBlur = 6; ctx.strokeStyle = '#f1e9ff'; ctx.lineWidth = w; ctx.stroke()
    }
    const loop = (t: number) => {
      raf = 0
      if (!visible) return
      const st = state.current, r = el.getBoundingClientRect(), b = src.current!.getBoundingClientRect(), l = link.current!.getBoundingClientRect()
      const sx = b.left - r.left + b.width / 2, sy = b.top - r.top + b.height / 2
      if (!st.hot && t > idleAt) { flashUntil = t + 180; idleAt = t + 2600 + Math.random() * 3200 }
      const on = st.hot || t < flashUntil
      el.toggleAttribute('data-hot', on)
      if (t - last > 55) {
        last = t
        ctx.clearRect(0, 0, r.width, r.height)
        if (on) {
          const tx = st.hot ? st.px : l.left - r.left + Math.random() * l.width
          const ty = st.hot ? st.py : l.top - r.top + l.height / 2
          arc(sx, sy, tx, ty, 1.4)
          if (Math.random() > 0.5) arc(sx, sy, tx + (Math.random() - 0.5) * 40, ty + (Math.random() - 0.5) * 30, 0.8)
        }
      }
      raf = requestAnimationFrame(loop)
    }
    // außerhalb des Bildes steht die Schleife still; beim Reinscrollen gleich einmal entladen
    const show = (v: boolean) => {
      const was = visible
      visible = v
      if (visible && !was) idleAt = performance.now() + 350
      if (visible && !raf) raf = requestAnimationFrame(loop)
    }
    const io = new IntersectionObserver(([e]) => show(e.isIntersecting), { threshold: 0.6 })
    io.observe(el)
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect()
      ctx.clearRect(0, 0, c.width, c.height); el.removeAttribute('data-hot')
    }
  }, [still])
  const move = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    Object.assign(state.current, { px: e.clientX - r.left, py: e.clientY - r.top })
  }
  const on = (e: PointerEvent<HTMLElement>) => { move(e); state.current.hot = true }
  const off = () => { state.current.hot = false }
  return (
    <aside ref={wrap} className={`${s.bar} ${s.storm}`} aria-label="Webentwicklung"
      onPointerMove={move} onPointerEnter={on} onPointerLeave={off}>
      <canvas ref={cv} className={s.canvas} aria-hidden="true" />
      <p className={s.stormRow}>
        <span ref={src} className={s.src}><Bolt className={s.stormBolt} /></span>
        <span>{LEAD}</span>
        <a ref={link} className={s.pill} href={LS_URL} target="_blank" rel="noopener noreferrer">{NAME}<OutArrow className={s.pillArrow} /></a>
      </p>
    </aside>
  )
}

/** Touch: sobald die Leiste fast ganz im Bild ist, schlägt der Blitz ein und die Zickzack-Linie bleibt als Link-Zeichen stehen;
 *  solange sie im Bild bleibt, schlägt er wie am Desktop alle paar Sekunden erneut ein */
function Strike({ still }: { still: boolean }) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current!
    if (!('IntersectionObserver' in window)) { el.toggleAttribute('data-live', true); return }
    let timer = 0
    const strike = () => {
      el.removeAttribute('data-strike')
      void el.offsetWidth // Reflow, damit die CSS-Animationen von vorn starten
      el.setAttribute('data-strike', '')
      timer = window.setTimeout(strike, 3200 + Math.random() * 3000)
    }
    const io = new IntersectionObserver(([e]) => {
      // kein Abbruch bei unverändertem data-live: nach Umschalten von „Bewegung reduzieren“ muss der erste Aufruf neu starten
      const live = e.intersectionRatio >= 0.8
      el.toggleAttribute('data-live', live)
      clearTimeout(timer)
      if (live && !still) strike()
      else el.removeAttribute('data-strike')
    }, { threshold: [0, 0.8] })
    io.observe(el)
    return () => { io.disconnect(); clearTimeout(timer); el.removeAttribute('data-strike') }
  }, [still])
  return (
    <aside ref={ref} className={`${s.bar} ${s.strike}`} aria-label="Webentwicklung">
      <p className={s.strikeRow}>
        <Bolt className={s.strikeBolt} />
        <span>{LEAD}</span>
        <a className={s.zigLink} href={LS_URL} target="_blank" rel="noopener noreferrer">
          {NAME}
          <OutArrow className={s.zigArrow} />
          <svg className={s.zig} viewBox="0 0 200 10" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 6 L22 2 L40 8 L63 1 L84 7 L107 2 L128 8 L150 2 L172 7 L200 3" />
          </svg>
        </a>
      </p>
    </aside>
  )
}

export default function Credit() {
  // ohne change-Listener käme „Bewegung reduzieren“ nie an → dann lieber gleich statisch
  const fine = useMedia(FINE), still = useMedia(REDUCE) || typeof window.matchMedia(REDUCE).addEventListener !== 'function'
  return fine ? <Storm still={still} /> : <Strike still={still} />
}
