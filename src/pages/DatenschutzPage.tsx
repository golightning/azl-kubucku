import LegalPage from './LegalPage'
import { ADDRESS, MAIL, OWNER, TEL_LABEL } from '../data/contact'

export default function DatenschutzPage() {
  return (
    <LegalPage title="Datenschutz" description="Datenschutzerklärung von Automobile AZL Kubukcu gemäß DSGVO.">
      <section>
        <h2>1. Verantwortlicher</h2>
        <p>Automobile AZL Kubukcu, Inhaber {OWNER}<br />{ADDRESS.street}, {ADDRESS.city}<br />Telefon: {TEL_LABEL} · E-Mail: <a href={`mailto:${MAIL}`}>{MAIL}</a></p>
      </section>
      <section>
        <h2>2. Hosting und Server-Logdateien</h2>
        <p>Diese Website wird bei Vercel Inc. gehostet. Beim Aufruf verarbeitet der Server technisch notwendige Daten, die Ihr Browser übermittelt: IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Referrer, Browsertyp und Betriebssystem. Das dient der sicheren und stabilen Auslieferung der Website (Art. 6 Abs. 1 lit. f DSGVO). Eine Zusammenführung mit anderen Daten findet nicht statt.</p>
        <p>Vercel kann Daten auch in den USA verarbeiten. Grundlage ist der Angemessenheitsbeschluss der EU-Kommission (EU-US Data Privacy Framework) bzw. Standardvertragsklauseln.</p>
      </section>
      <section>
        <h2>3. Keine Cookies, kein Tracking</h2>
        <p>Diese Website setzt keine Cookies und verwendet keine Analyse- oder Werbedienste. Schriften und das 3D-Modell werden vom eigenen Server geladen, nicht von Drittanbietern.</p>
      </section>
      <section>
        <h2>4. Kontakt per Telefon, E-Mail oder WhatsApp</h2>
        <p>Wenn Sie uns kontaktieren, verarbeiten wir Ihre Angaben, um Ihre Anfrage zu bearbeiten (Art. 6 Abs. 1 lit. b DSGVO). Bei WhatsApp gelten zusätzlich die Datenschutzbestimmungen von WhatsApp (Meta Platforms Ireland Ltd.).</p>
      </section>
      <section>
        <h2>5. Links zu anderen Diensten</h2>
        <p>Links zu Google Maps (Route planen), Instagram und Lightning Solutions öffnen die Seiten dieser Anbieter erst, wenn Sie sie anklicken. Erst dann gelten deren Datenschutzbestimmungen.</p>
      </section>
      <section>
        <h2>6. Ihre Rechte</h2>
        <p>Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch (Art. 15–21 DSGVO). Wenden Sie sich dazu an die oben genannte Adresse.</p>
        <p>Sie können sich außerdem bei einer Aufsichtsbehörde beschweren, zum Beispiel beim Landesbeauftragten für den Datenschutz und die Informationsfreiheit Baden-Württemberg.</p>
      </section>
    </LegalPage>
  )
}
