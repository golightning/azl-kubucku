import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Sign from '../Sign/Sign'
import { TEL } from '../../data/contact'
import s from './Header.module.css'

const NAV = [['leistungen', 'Leistungen'], ['projekt', 'Projekt'], ['bewertungen', 'Bewertungen'], ['kontakt', 'Kontakt']]

export default function Header() {
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40)
    f(); addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])
  return (
    <header className={`${s.top} ${solid ? s.solid : ''}`}>
      <div className={`wrap ${s.row}`}>
        <Link className={s.brand} to="/" aria-label="AZL Kubukcu · CK Performance, Startseite">
          <Sign lit />
          <span>AZL Kubukcu<i>Werkstatt &amp; Tuning</i></span>
        </Link>
        <nav className={s.nav} aria-label="Hauptnavigation">
          {NAV.map(([id, label]) => <Link key={id} to={`/#${id}`}>{label}</Link>)}
        </nav>
        <a className={`btn lit ${s.call}`} href={TEL}>Anrufen</a>
      </div>
    </header>
  )
}
