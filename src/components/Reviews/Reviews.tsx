import Reveal from '../Reveal'
import { Star } from '../Icons'
import { REVIEWS } from '../../data/contact'
import s from './Reviews.module.css'

export default function Reviews() {
  return (
    <section id="bewertungen" className={s.sec}>
      <div className="wrap">
        <Reveal className={s.score}>
          <b>4,9</b>
          <div><span className={s.stars} role="img" aria-label="5 von 5 Sternen">{[1, 2, 3, 4, 5].map(i => <Star key={i} />)}</span><br />215 Bewertungen bei Google</div>
        </Reveal>
        <div className={s.revs}>
          {REVIEWS.map(r => <blockquote key={r.n} className={s.rev}>„{r.q}“<footer>{r.n}</footer></blockquote>)}
        </div>
        {/* Hinweis nach § 5b Abs. 3 UWG */}
        <p className={s.legal}>Auswahl echter Google-Rezensionen, gekürzt. Rezensionen werden von Google nicht auf Echtheit geprüft. Stand: 09.12.2026.</p>
      </div>
    </section>
  )
}
