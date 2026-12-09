# Spec Delta

## Purpose

Das Vorzeigeprojekt UL QC 1 von CK Performance soll als ruhig ablaufende 3D-Szene zu sehen sein, ohne die Seite zu bremsen und ohne dass Besucher etwas bedienen müssen.

## ADDED Requirements

### Requirement: Nicht steuerbare 3D-Szene
Der Abschnitt „Projekt im Fokus“ MUST das Modell des UL QC 1 auf nächtlicher Fahrt mit selbst kreisender Kamera zeigen. Er MUST NOT Buttons oder andere Bedienelemente enthalten, und die Szene MUST NOT auf Maus, Touch oder Tastatur reagieren.

#### Scenario: Keine Bedienung
- **WHEN** ein Besucher in der Szene klickt, wischt oder scrollt
- **THEN** verändert sich die Szene nicht und die Seite scrollt normal weiter

#### Scenario: Kennzeichnung
- **WHEN** die 3D-Szene läuft
- **THEN** ist sie als „Vereinfachtes 3D-Modell“ gekennzeichnet

### Requirement: Spätes Laden
Die 3D-Szene MUST erst geladen werden, wenn sich der Abschnitt bis auf etwa 300 px dem sichtbaren Bereich nähert. Der Einstieg MUST ohne die 3D-Bibliothek nutzbar sein.

#### Scenario: Erster Seitenaufruf
- **WHEN** ein Besucher die Seite öffnet und nicht scrollt
- **THEN** wird die 3D-Bibliothek nicht geladen

### Requirement: Rendern nur bei Sichtbarkeit
Die laufende Animation MUST pausieren, sobald kein Teil des Abschnitts mehr sichtbar ist, und MUST beim Zurückscrollen wieder anlaufen. Einzelne Bilder beim Initialisieren oder nach einer Größenänderung sind auch außerhalb erlaubt.

#### Scenario: Abschnitt außerhalb
- **WHEN** die Animation läuft und der Abschnitt danach 150 px außerhalb des Bildschirms liegt, ohne dass sich die Fenstergröße ändert
- **THEN** zeichnet die Szene keine fortlaufenden Bilder mehr

#### Scenario: Zurückscrollen
- **WHEN** der Abschnitt wieder sichtbar wird
- **THEN** läuft die Fahrt weiter

### Requirement: Foto-Rückfall
Wenn WebGL beim Start fehlt oder der Grafikkontext später verloren geht, MUST der Abschnitt ein Foto zeigen, die Bildnotiz auf „Foto: UL QC 1 vor der Halle“ ändern und den Hinweis auf das 3D-Modell aus dem Text entfernen.

#### Scenario: Kein WebGL
- **WHEN** der Browser kein WebGL anbietet
- **THEN** erscheint das Foto mit passender Bildnotiz

#### Scenario: Kontextverlust während der Fahrt
- **WHEN** der Grafikkontext verloren geht, während die Szene läuft
- **THEN** wird die Szene freigegeben und das Foto mit passender Bildnotiz angezeigt

### Requirement: Reduzierte Bewegung
Bei der Einstellung „Bewegung reduzieren“ MUST die Szene als Standbild ohne Fahrt und ohne Kamerabewegung erscheinen.

#### Scenario: Bewegung reduziert
- **WHEN** das System prefers-reduced-motion meldet
- **THEN** stehen Auto und Kamera still
