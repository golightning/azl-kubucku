import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Sign from '../Sign/Sign'
import Credit from '../Credit/Credit'
import { INSTAGRAM, MAIL, OWNER, TEL } from '../../data/contact'
import s from './Footer.module.css'

/** Anrufleiste am Handy, sobald der Hero aus dem Bild ist */
function Dock() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const f = () => setShow(window.scrollY > window.innerHeight * 0.75)
    f(); addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])
  return <div className={`${s.dock} ${show ? s.show : ''}`}><a className="btn lit" href={TEL}>Jetzt anrufen</a></div>
}

export default function Footer() {
  return (
    <>
      <footer className={s.site}>
        <div className={`wrap ${s.row}`}>
          <Sign className={s.sign} />
          <span>Automobile AZL Kubukcu · Inh. {OWNER} · <a href={`mailto:${MAIL}`}>{MAIL}</a></span>
          <nav className={s.nav} aria-label="Rechtliches">
            <Link to="/impressum">Impressum</Link><Link to="/datenschutz">Datenschutz</Link>
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram</a>
          </nav>
        </div>
      </footer>
      <Credit />
      <Dock />
    </>
  )
}
