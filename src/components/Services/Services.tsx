import Reveal from '../Reveal'
import Sign from '../Sign/Sign'
import { Car } from '../Icons'
import { CallBtn } from '../Cta'
import { MAIL, WA } from '../../data/contact'
import s from './Services.module.css'

const WERKSTATT = ['Diagnose und Fehlersuche', 'Software-Probleme', 'Lichtmaschine, Lenkung', 'Kundendienst und Bremsen', 'Reifen', 'Ersatzteile']
const TUNING = ['KW Gewindefahrwerke', 'Null-Bar Luftfahrwerke', 'Software-Tuning', 'Auspuffanlagen', 'Verbreiterungen', 'Sternenhimmel']

export default function Services() {
  return (
    <>
      <section id="leistungen">
        <div className="wrap">
          <Reveal><h2 className="h2">Zwei Türen, eine Halle</h2><p className="lede">Vater und Sohn, ein Betrieb: vorne wird repariert, hinten wird gebaut.</p></Reveal>
          <div className={s.doors}>
            <Reveal className={s.door}>
              <div className={s.pic}><Car /><span>Foto Werkstatt folgt</span></div>
              <div className={s.body}>
                <span className={s.pill}>AZL Kubukcu · Werkstatt</span>
                <h3>Werkstatt an der A8</h3>
                <p>Diagnose, Reparatur, Kundendienst. Viele Kunden kamen auf der Durchreise mit einer Panne und sind trotzdem pünktlich weitergefahren.</p>
                <ul className={s.list}>{WERKSTATT.map(x => <li key={x}>{x}</li>)}</ul>
                <div className={s.cta}><CallBtn label="Werkstatt anrufen" icon={false} /></div>
              </div>
            </Reveal>
            <Reveal className={s.door} id="tuning">
              <div className={s.pic}><Car /><span>Foto Tuning folgt</span></div>
              <div className={s.body}>
                <Sign label="CK Performance" className={s.tag} />
                <h3>Fahrwerk, Software, Optik</h3>
                <p>Tieferlegen, abstimmen, verbreitern. Wir bauen dein Auto so, wie du es dir vorstellst, mit Teilen, für die wir offizieller Händler sind.</p>
                <ul className={s.list}>{TUNING.map(x => <li key={x}>{x}</li>)}</ul>
                <div className={s.cta}>
                  {WA
                    ? <a className="btn line" href={WA} target="_blank" rel="noopener noreferrer">Anfrage per WhatsApp</a>
                    : <a className="btn line" href={`mailto:${MAIL}?subject=Tuning-Anfrage`}>Tuning anfragen</a>}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <div className={s.brands}>
        <div className={`wrap ${s.brandsRow}`}><p>Offizieller Händler</p><b>KW</b><b>Null-Bar</b><p>Außerdem verbaut</p><b>Maxton Design</b><b>89zero</b></div>
      </div>
    </>
  )
}
