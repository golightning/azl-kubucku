import Reveal from '../Reveal'
import { INSTAGRAM } from '../../data/contact'
import q8 from '../../assets/ig/audi-q8.jpg'
import rs4 from '../../assets/ig/audi-rs4.jpg'
import e450 from '../../assets/ig/e450-coupe.jpg'
import opc from '../../assets/ig/corsa-opc.jpg'
import gts from '../../assets/ig/porsche-gts.jpg'
import s from './Projects.module.css'

// Fotos und Angaben aus den Instagram-Beiträgen von CK Performance
const ITEMS = [
  [q8, 'Audi Q8', '23-Zoll-Schmiedefelgen, tiefer per Luftfahrwerk'],
  [rs4, 'Audi RS4 B9', 'KW V3, Motor- und Getriebeabstimmung'],
  [e450, 'Mercedes E450 Coupé', 'KW V3 Gewindefahrwerk, 20 Zoll'],
  [opc, 'Opel Corsa OPC', 'Luftfahrwerk, Clubsportbügel'],
  [gts, 'Porsche GTS 4.0', 'H&R Federn'],
]

export default function Projects() {
  return (
    <section>
      <div className="wrap">
        <Reveal className={s.head}>
          <h2 className="h2">Aus der Halle</h2>
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Alle Projekte auf Instagram</a>
        </Reveal>
        <div className={s.gal}>
          {ITEMS.map(([src, t, k]) => (
            <figure key={t}>
              <img src={src} alt={`${t} vor der Halle`} loading="lazy" decoding="async" />
              <figcaption>{t}<span>{k}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
