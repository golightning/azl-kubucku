# Proposal

## Why

Automobile AZL Kubukcu und CK Performance brauchen eine Website, über die Durchreisende an der A8 die Werkstatt sofort anrufen oder anfahren können und die gleichzeitig das Tuning unter eigener Marke zeigt. Entwurf D „Halle“ ist intern als Designrichtung freigegeben; die Freigabe durch den Inhaber steht noch aus und wird hier ergänzt, sobald sie vorliegt. Dieser Change hält den umgesetzten und intern geprüften Stand nachträglich fest.

## What Changes

- Einseitige Startseite im Look des CK-Performance-Schilds: schwarze Halle, Schildweiß, Akzent Porsche Acid Green statt Orange.
- Anruf, Route und Öffnungsstatus sind auf Desktop und Handy sofort erreichbar, auf dem Handy zusätzlich über eine feste Anrufleiste.
- Zwei Leistungskarten: „Werkstatt an der A8“ (nur Leistungen, die Rezensionen belegen, kein Pannendienst) und CK Performance mit „Tuning anfragen“.
- Abschnitt „Projekt im Fokus“ mit dem UL QC 1 als nicht steuerbarem 3D-Modell, das bei fehlendem oder verlorenem WebGL auf ein Foto zurückfällt.
- Impressum und Datenschutz als eigene Seiten; keine Cookies, kein Tracking.
- Lightning-Solutions-Credit im Footer, auf Desktop und Handy.

## Capabilities

### New Capabilities
- `kontakt-und-oeffnungszeiten`: Anruf, Route, Anfrage-Wege, Live-Öffnungsstatus und Öffnungszeiten.
- `projekt-showcase-3d`: Darstellung des Vorzeigeprojekts als automatisch ablaufende 3D-Szene mit Foto-Rückfall.
- `rechtstexte`: Impressum, Datenschutz und der Verzicht auf Cookies und Tracking.
- `entwickler-credit`: Hinweis auf den Entwickler im Footer.

### Modified Capabilities
<!-- keine: es gibt noch keine Specs -->

## Impact

- Neue React-App (Vite, TypeScript, CSS Modules, react-router) im Projektroot, Deployment auf Vercel mit strikter CSP.
- Abhängigkeit three.js für die 3D-Szene, nur nachgeladen. Das Automodell kommt unverändert aus `3d/qc1/`.
- Platzhalter bis zur Kundenfreigabe: hochformattaugliches Foto des QC 1, WhatsApp-Nummer, Logo als SVG, Domain, USt-IdNr. und Handwerkskammer.
