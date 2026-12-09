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
Auf Geräten mit Maus MUST der Credit einen Blitzeffekt zum Mauszeiger zeigen, auf Touch-Geräten einen einmaligen Blitz beim Hineinscrollen. Bei reduzierter Bewegung MUST der Effekt entfallen.

#### Scenario: Touch-Gerät
- **WHEN** der Credit auf einem Touch-Gerät in den sichtbaren Bereich scrollt
- **THEN** schlägt einmal ein Blitz ein
