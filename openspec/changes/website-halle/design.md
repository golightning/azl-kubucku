# Design

## Context

Motivation siehe proposal.md. Anforderungen siehe specs/. Vorbild für Aufbau und Deployment ist das Mondial-Projekt (React, Vite, Vercel). Das Automodell UL QC 1 existiert bereits in `3d/qc1/` als prozedurales three.js-Modell.

## Goals / Non-Goals

**Goals:**
- Schnell auf dem Handy: der Einstieg kommt ohne die 3D-Bibliothek aus.
- Strikte CSP ohne Inline-Skripte und ohne Fremd-Hosts, lokal prüfbar.

**Non-Goals:**
- Kein CMS, kein Buchungssystem, kein Kontaktformular.
- Keine steuerbare 3D-Szene (Türen öffnen o. Ä.).

## Decisions

- **Stack wie Mondial** (React 18, Vite 6, TypeScript strict, CSS Modules, react-router 7). Credit-Komponente, `useReveal` und `useSEO` sind übernommen. Alternative statisches HTML: verworfen, weil Rechtstextseiten und Komponenten mit Mondial geteilt werden sollen.
- **Eine Quelle für das Automodell**: die Seite importiert `3d/qc1/auto.js` direkt (`allowJs`, ohne Typprüfung), statt eine Kopie zu pflegen.
- **3D getrennt laden und rendern**: ein Beobachter lädt die Szene per dynamischem Import 300 px vor dem Abschnitt, ein zweiter startet und stoppt die Animation nach echter Sichtbarkeit. Bei `webglcontextlost` wird die Szene freigegeben und das Foto gezeigt.
- **Bildausschnitt je Format**: auf breiten Bildschirmen schiebt ein View-Offset das Auto ins rechte Drittel neben den Text, im Hochformat nach oben über den Text.
- **Logo in CSS nachgebaut**, bis eine SVG-Datei vorliegt.
- **Öffnungsstatus in Europe/Berlin** über `Intl.DateTimeFormat`, mit Node-Tests ohne zusätzliche Testbibliothek.
- **CSP**: `vercel.json` ist die Quelle, `vite preview` sendet dieselben Header, damit die Policy vor dem Deployment geprüft werden kann.

## Risks / Trade-offs

- [3D-Leistung auf schwachen Handys ungetestet] → Pause außerhalb des Bildschirms, Pixelratio auf 2 begrenzt, Foto-Rückfall. Test auf echtem iPhone und Android vor dem Livegang.
- [Ersatzfoto im Hochformat: das Schild dominiert, der Porsche ist nur teilweise zu sehen] → ein eigenes, hochformattaugliches Foto des QC 1 einsetzen, sobald Originale da sind.
- [Domain `azlkubukcu.de` angenommen] → vor dem Livegang in index.html, `SITE` und den Angaben für Google bestätigen.
- [Rechtstexte ohne juristische Prüfung] → Prüfung vor dem Livegang.

## Open Questions

- Liest der Inhaber info@azlkubukcu.de regelmäßig? Klärung in Task 6.6. Falls nicht, wechselt nur das Linkziel der Tuning-Anfrage auf Telefon.
