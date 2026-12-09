import LegalPage from './LegalPage'
import { ADDRESS, FAX_LABEL, MAIL, OWNER, TEL, TEL_LABEL } from '../data/contact'
import s from './LegalPage.module.css'

export default function ImpressumPage() {
  return (
    <LegalPage title="Impressum" description="Impressum von Automobile AZL Kubukcu, Gottlieb-Daimler-Straße 16, 89150 Laichingen.">
      <section>
        <h2>Angaben gemäß § 5 DDG</h2>
        <p>Automobile AZL Kubukcu<br />Inhaber: {OWNER}<br />{ADDRESS.street}<br />{ADDRESS.city}</p>
      </section>
      <section>
        <h2>Kontakt</h2>
        <p>Telefon: <a href={TEL}>{TEL_LABEL}</a><br />Fax: {FAX_LABEL}<br />E-Mail: <a href={`mailto:${MAIL}`}>{MAIL}</a></p>
      </section>
      <section>
        <h2>Umsatzsteuer und Handwerksrolle</h2>
        {/* shortcut: Angaben liefert der Inhaber, bis dahin sichtbar als offen markiert */}
        <p className={s.open}>USt-IdNr., zuständige Handwerkskammer und Eintrag in die Handwerksrolle werden ergänzt.</p>
      </section>
      <section>
        <h2>Verantwortlich für den Inhalt gemäß § 18 Abs. 2 MStV</h2>
        <p>{OWNER}<br />{ADDRESS.street}<br />{ADDRESS.city}</p>
      </section>
      <section>
        <h2>Verbraucherstreitbeilegung</h2>
        <p>Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
      </section>
      <section>
        <h2>Haftung für Inhalte und Links</h2>
        <p>Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Für Inhalte externer Websites, auf die wir verlinken, ist stets der jeweilige Anbieter verantwortlich. Bei Bekanntwerden von Rechtsverletzungen entfernen wir entsprechende Links umgehend.</p>
      </section>
      <section>
        <h2>Urheberrecht</h2>
        <p>Die Inhalte dieser Website unterliegen dem deutschen Urheberrecht. Vervielfältigung, Bearbeitung und Verbreitung außerhalb der Grenzen des Urheberrechts bedürfen der schriftlichen Zustimmung des Inhabers. Marken- und Produktnamen gehören ihren jeweiligen Inhabern.</p>
      </section>
    </LegalPage>
  )
}
