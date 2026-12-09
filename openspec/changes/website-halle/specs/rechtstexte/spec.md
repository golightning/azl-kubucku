# Spec Delta

## Purpose

Die Website muss die Anbieterkennzeichnung und eine Datenschutzerklärung bereitstellen und darf ohne Einwilligung keine Daten an Dritte geben.

## ADDED Requirements

### Requirement: Impressum
Unter /impressum MUST ein Impressum nach § 5 DDG und § 18 Abs. 2 MStV erreichbar sein, mit Betrieb, Inhaber, Anschrift, Telefon, Fax und E-Mail. Fehlende Pflichtangaben MUST sichtbar als offen markiert sein.

#### Scenario: Direkter Aufruf
- **WHEN** ein Besucher /impressum direkt aufruft
- **THEN** erscheint das Impressum, und die Seite ist für Suchmaschinen auf noindex gesetzt

#### Scenario: Fehlende USt-IdNr.
- **WHEN** USt-IdNr. oder Handwerkskammer noch nicht vorliegen
- **THEN** ist der Abschnitt als „wird ergänzt“ markiert

### Requirement: Datenschutzerklärung
Unter /datenschutz MUST eine Datenschutzerklärung erreichbar sein, die Verantwortlichen, Hosting und Server-Logs, Kontaktwege, externe Links und die Rechte der Betroffenen samt Aufsichtsbehörde nennt.

#### Scenario: Direkter Aufruf
- **WHEN** ein Besucher /datenschutz direkt aufruft
- **THEN** erscheint die Datenschutzerklärung

### Requirement: Keine Cookies und keine Drittanbieter
Die Seite MUST NOT Cookies setzen, Analyse- oder Werbedienste einbinden oder beim Seitenaufruf Ressourcen von fremden Servern laden. Schriften, Bilder und das 3D-Modell MUST vom eigenen Server kommen.

#### Scenario: Seitenaufruf
- **WHEN** die Startseite unter der ausgelieferten Content-Security-Policy geladen wird
- **THEN** werden keine Cookies gesetzt und keine Anfragen an fremde Hosts gestellt

### Requirement: Rechtstexte aus dem Footer erreichbar
Der Footer MUST auf jeder Seite Links zu Impressum und Datenschutz enthalten.

#### Scenario: Footer-Link
- **WHEN** ein Besucher im Footer auf „Datenschutz“ tippt
- **THEN** öffnet sich /datenschutz am Seitenanfang
