# Spec Delta

## Purpose

Am Seitenende soll ein Hinweis auf Lightning Solutions als Entwickler der Website stehen, auf Desktop und Handy, ohne Inhalte oder die Anrufleiste zu verdecken.

## ADDED Requirements

### Requirement: Credit im Footer
Unter dem Footer MUST der Hinweis „Diese Website wurde entwickelt von Lightning Solutions“ mit einem Link stehen, der golightning.ai in einem neuen Tab öffnet.

#### Scenario: Link öffnen
- **WHEN** ein Besucher auf „Lightning Solutions“ tippt
- **THEN** öffnet sich golightning.ai in einem neuen Tab

### Requirement: Nicht von der Anrufleiste verdeckt
Auf dem Handy MUST der Credit oberhalb der festen Anrufleiste liegen und antippbar bleiben.

#### Scenario: Seitenende auf dem Handy
- **WHEN** ein Besucher auf einem 390 px breiten Bildschirm ganz nach unten scrollt
- **THEN** ist der Credit vollständig über der Leiste „Jetzt anrufen“ sichtbar

### Requirement: Effekt passend zum Gerät
Auf Geräten mit Maus MUST der Credit Lichtbögen zum Mauszeiger zeigen. Auf Touch-Geräten MUST ein Blitz einschlagen, sobald mindestens 80 % des Credits sichtbar sind, und MUST sich alle 3 bis 6 Sekunden wiederholen, solange das so bleibt. Bei reduzierter Bewegung MUST der Effekt entfallen.

#### Scenario: Touch-Gerät, Credit im Bild
- **WHEN** der Credit auf einem Touch-Gerät zu mindestens 80 % in den sichtbaren Bereich scrollt
- **THEN** schlägt sofort ein Blitz ein und wiederholt sich alle 3 bis 6 Sekunden

#### Scenario: Touch-Gerät, Credit verlässt das Bild
- **WHEN** weniger als 80 % des Credits sichtbar sind
- **THEN** schlagen keine weiteren Blitze ein

#### Scenario: Bewegung reduziert
- **WHEN** das System prefers-reduced-motion meldet
- **THEN** zeigt der Credit keinen Blitz- oder Lichtbogeneffekt
