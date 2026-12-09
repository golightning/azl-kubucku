# Spec Delta

## Purpose

Besucher, oft Durchreisende mit einem Problem am Auto, sollen den Betrieb ohne Umweg anrufen, anfahren oder anfragen können und sofort sehen, ob gerade geöffnet ist.

## ADDED Requirements

### Requirement: Anruf ist überall sofort erreichbar
Die Seite MUST die Telefonnummer 07333 5017 als anklickbaren Anruf-Link im Kopfbereich, im Einstieg und im Kontaktabschnitt anbieten.

#### Scenario: Anruf aus dem Einstieg
- **WHEN** ein Besucher im Einstieg auf die Telefonnummer tippt
- **THEN** öffnet sich ein Anruf an +49 7333 5017

### Requirement: Feste Anrufleiste auf dem Handy
Auf schmalen Bildschirmen (unter 960 px) MUST nach dem Scrollen über den Einstieg hinaus eine feste Leiste „Jetzt anrufen“ am unteren Rand erscheinen. Inhalte am Seitenende MUST darüber erreichbar bleiben.

#### Scenario: Leiste erscheint nach dem Einstieg
- **WHEN** ein Besucher auf einem 390 px breiten Bildschirm weiter als drei Viertel der Fensterhöhe scrollt
- **THEN** ist die Leiste „Jetzt anrufen“ sichtbar

#### Scenario: Keine Leiste auf dem Desktop
- **WHEN** die Seite mindestens 960 px breit ist
- **THEN** wird die Leiste nicht angezeigt

### Requirement: Route planen
Die Seite MUST im Einstieg und im Kontaktabschnitt einen Link „Route planen“ anbieten, der eine Google-Maps-Route zur Gottlieb-Daimler-Straße 16, 89150 Laichingen in einem neuen Tab öffnet.

#### Scenario: Route aus dem Kontaktabschnitt
- **WHEN** ein Besucher auf „Route planen“ tippt
- **THEN** öffnet sich in einem neuen Tab die Route zur Werkstatt

### Requirement: Tuning-Anfrage
Die CK-Performance-Karte MUST eine Anfrage ermöglichen: per WhatsApp, sobald eine Nummer hinterlegt ist, sonst als E-Mail an info@azlkubukcu.de mit dem Betreff „Tuning-Anfrage“.

#### Scenario: Ohne WhatsApp-Nummer
- **WHEN** keine WhatsApp-Nummer hinterlegt ist und ein Besucher „Tuning anfragen“ wählt
- **THEN** öffnet sich eine E-Mail an info@azlkubukcu.de mit dem Betreff „Tuning-Anfrage“

#### Scenario: Mit WhatsApp-Nummer
- **WHEN** eine WhatsApp-Nummer hinterlegt ist
- **THEN** zeigt die Karte stattdessen „Anfrage per WhatsApp“ und öffnet den Chat in einem neuen Tab

### Requirement: Werkstattleistungen nur belegt
Die Werkstattkarte MUST nur Leistungen nennen, die durch Rezensionen belegt sind, und MUST NOT einen Pannen- oder Abschleppdienst, Notfallnummern oder „24/7“ versprechen, solange der Inhaber das nicht bestätigt hat.

#### Scenario: Überschrift der Werkstattkarte
- **WHEN** die Leistungskarten angezeigt werden
- **THEN** lautet die Überschrift der Werkstattkarte „Werkstatt an der A8“ und nicht „Pannenhilfe“

### Requirement: Live-Öffnungsstatus
Der Einstieg MUST anzeigen, ob gerade geöffnet ist, berechnet in deutscher Zeit (Europe/Berlin) unabhängig von der Zeitzone des Geräts, und den Status mindestens einmal pro Minute aktualisieren. Öffnungszeiten: Mo–Fr 9–18 Uhr, Sa 10–12 Uhr, So geschlossen.

#### Scenario: Werktags geöffnet
- **WHEN** es Mittwoch 10:00 Uhr in Berlin ist
- **THEN** zeigt der Status „Jetzt geöffnet bis 18:00 Uhr“

#### Scenario: Samstagnachmittag geschlossen
- **WHEN** es Samstag 13:00 Uhr in Berlin ist
- **THEN** zeigt der Status „Geschlossen“ und nennt die nächste Öffnung am Montag um 9:00 Uhr

### Requirement: Öffnungszeiten-Tabelle mit heutigem Tag
Der Kontaktabschnitt MUST alle Wochentage mit Zeiten auflisten und den heutigen Tag optisch sowie für Screenreader (aria-current="date") hervorheben.

#### Scenario: Heute markiert
- **WHEN** heute Mittwoch ist
- **THEN** ist die Zeile „Mittwoch“ hervorgehoben und trägt aria-current="date"
