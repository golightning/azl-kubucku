# Tasks

## 1. Projektgrundlage

- [x] 1.1 React-App nach Mondial-Vorbild anlegen (Vite, TypeScript, CSS Modules, Router, ESLint) und prüfen, dass `npm run build` durchläuft
- [x] 1.2 `vercel.json` mit strikter CSP und SPA-Rewrite übernehmen und prüfen, dass `vite preview` dieselben Header sendet

## 2. Kontakt und Öffnungszeiten

- [x] 2.1 Kontaktdaten zentral in `src/data/contact.ts` und Anruf-, Route- und Anfrage-Buttons umsetzen; prüfen, dass Anruf- und Mail-Links die richtigen Ziele haben
- [x] 2.2 Öffnungsstatus in Europe/Berlin umsetzen und mit `npm test` prüfen (5 Tests grün)
- [x] 2.3 Mobile Anrufleiste umsetzen und bei 390 px prüfen, dass sie nach dem Einstieg erscheint und bei 1440 px fehlt
- [x] 2.4 Werkstattkarte „Werkstatt an der A8“ und „Tuning anfragen“ per E-Mail umsetzen und im Browser prüfen

## 3. Projekt-Showcase 3D

- [x] 3.1 Szene mit dem Modell aus `3d/qc1/` ohne Bedienelemente einbauen und prüfen, dass der Abschnitt keine Buttons enthält und die Szene keine Pointer-Events annimmt
- [x] 3.2 Vorladen und Rendern trennen und messen, dass 150 px außerhalb des Bildschirms keine Zeichenaufrufe mehr erfolgen
- [x] 3.3 Foto-Rückfall bei fehlendem WebGL und nach simuliertem Kontextverlust prüfen (Foto und Bildnotiz, keine Konsolenwarnung)

## 4. Rechtstexte und Credit

- [x] 4.1 Impressum und Datenschutz anlegen und prüfen, dass beide Seiten direkt erreichbar sind
- [x] 4.2 Lightning-Solutions-Credit übernehmen und bei 390 px prüfen, dass er über der Anrufleiste antippbar ist

## 5. Integration

- [x] 5.1 Produktionsbuild mit CSP bei 390 und 1440 px durchklicken: keine Konsolenfehler, kein seitlicher Überlauf; `npm run lint`, `npm run build`, `npm test` grün

## 6. Vor dem Livegang (offen, braucht den Inhaber)

- [ ] 6.0 Freigabe von Entwurf D und den Inhalten durch den Inhaber einholen und im Proposal vermerken
- [ ] 6.1 Scharfes Original des Hallenfotos und ein hochformattaugliches Foto des QC 1 einsetzen und bei 390 und 1440 px prüfen (Hallenfoto ist eingesetzt, das QC-1-Foto fehlt noch)
- [x] 6.2 Zwei bis drei echte Projekte mit kurzem Umbautext in „Aus der Halle“ einsetzen und im Browser prüfen (fünf Projekte plus die Bilder der beiden Leistungskarten aus dem Instagram-Profil, Texte aus den Beitragsunterschriften)
- [ ] 6.3 WhatsApp-Nummer eintragen und prüfen, dass Einstieg und Tuning-Karte auf WhatsApp umschalten
- [ ] 6.4 Domain bestätigen und in `index.html` sowie `SITE` eintragen; Canonical und Angaben für Google prüfen
- [ ] 6.5 USt-IdNr. und Handwerkskammer ins Impressum eintragen und Rechtstexte prüfen lassen
- [ ] 6.6 Bestätigen, dass info@azlkubukcu.de gelesen wird, und Umfang der Pannenhilfe klären
- [ ] 6.7 Kurztest auf echtem iPhone und Android: 3D läuft flüssig, Foto-Rückfall greift, Anruf und Route funktionieren
