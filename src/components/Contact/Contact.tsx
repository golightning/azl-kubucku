import Reveal from '../Reveal'
import { ADDRESS, TEL, TEL_LABEL, WA } from '../../data/contact'
import { HOURS, berlin, span } from '../../lib/hours'
import { RouteBtn } from '../Cta'
import s from './Contact.module.css'

export default function Contact() {
  const today = berlin().day
  return (
    <section className={s.contact} id="kontakt">
      <div className={`wrap ${s.grid}`}>
        <Reveal>
          <h2 className="h2">Komm vorbei</h2>
          <address className={s.addr}>{ADDRESS.street}<br />{ADDRESS.city}, direkt an der A8</address>
          <a className={s.tel} href={TEL}>{TEL_LABEL}</a>
          <div className="ctas">
            <RouteBtn />
            {WA && <a className="btn line" href={WA} target="_blank" rel="noopener noreferrer">WhatsApp</a>}
          </div>
        </Reveal>
        <Reveal>
          <ul className={s.hours}>
            {HOURS.map((d, i) => (
              <li key={d[0]} className={i === today ? s.today : ''} aria-current={i === today ? 'date' : undefined}><span>{d[0]}</span><span>{span(d)}</span></li>
            ))}
          </ul>
          <p className={s.note}>Barrierefreier Eingang und Parkplatz. Kartenzahlung und NFC möglich.</p>
        </Reveal>
      </div>
    </section>
  )
}
