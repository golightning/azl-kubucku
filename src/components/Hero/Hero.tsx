import { useEffect, useState } from 'react'
import { status } from '../../lib/hours'
import { CallBtn, SecondBtn } from '../Cta'
import photo from '../../assets/halle-nacht.jpg'
import s from './Hero.module.css'

export default function Hero() {
  const [st, setSt] = useState(status)
  useEffect(() => { const t = setInterval(() => setSt(status()), 60_000); return () => clearInterval(t) }, [])
  return (
    <section className={s.hero}>
      <figure className={s.fig}>
        {/* shortcut: 640-px-Vorschaubild als Platzhalter, Original in hoher Auflösung vom Inhaber einsetzen */}
        <img src={photo} alt="Schwarzer Porsche 911 vor der Halle von CK Performance bei Nacht, das Leuchtschild ist an" fetchPriority="high" />
      </figure>
      <div className="wrap">
        <span className={`${s.status} ${st.open ? '' : s.closed}`}>{st.text}</span>
        <h1 className={s.h1}>Hilfe an der A8. <em>Tuning</em> aus Laichingen.</h1>
        <p className={s.p}>AZL Kubukcu repariert, was kaputt ist, auch wenn du auf der Durchreise liegen bleibst. Unter CK Performance machen wir dein Auto tiefer, stärker und lauter.</p>
        <div className="ctas"><CallBtn /><SecondBtn /></div>
        <div className={s.facts}>
          <span><b>4,9 ★</b> aus 215 Google-Bewertungen</span>
          <span>Offizieller Händler für <b>KW</b> und <b>Null-Bar</b></span>
          <span><b>Gottlieb-Daimler-Str. 16</b>, Laichingen</span>
        </div>
      </div>
    </section>
  )
}
