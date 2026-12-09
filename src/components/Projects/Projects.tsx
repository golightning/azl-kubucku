import Reveal from '../Reveal'
import { Car } from '../Icons'
import { INSTAGRAM } from '../../data/contact'
import s from './Projects.module.css'

// shortcut: Platzhalter, bis die Fotos vom Inhaber da sind (Instagram-Download war nicht erlaubt)
const ITEMS = [['KW Gewindefahrwerk', 'Fahrwerk'], ['Null-Bar', 'Luftfahrwerk'], ['Verbreiterung', 'Optik'], ['Sternenhimmel', 'Innenraum'], ['Maxton Design', 'Optik']]

export default function Projects() {
  return (
    <section>
      <div className="wrap">
        <Reveal className={s.head}>
          <h2 className="h2">Aus der Halle</h2>
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Alle Projekte auf Instagram</a>
        </Reveal>
        <div className={s.gal}>
          {ITEMS.map(([t, k]) => (
            <figure key={t}><Car /><figcaption>{t}<span>{k} · Foto folgt</span></figcaption></figure>
          ))}
        </div>
      </div>
    </section>
  )
}
