# Formprüfung UL QC 1 (Porsche 997) – Runde 2

Stand: 09.12.2026 · Build: `teardown-out/dist/qc1.html` (Kopie: `design-preview/qc1-3d.html`)

## Prüfansicht

`qc1.html?pruef=<ansicht>` – neutrales graues Studio, kein Bloom, Lichter aus, alle Türen und Hauben zu, feste Kamera.

| Ansicht | URL-Parameter | Datei |
|---|---|---|
| Front | `front` | `nachher-front.png` |
| Front-Dreiviertel | `f34` | `nachher-f34.png` |
| Seite | `side` | `nachher-side.png` |
| Heck | `rear` | `nachher-rear.png` |
| wie front-3q-high.png | `ref-front` | `nachher-ref-front.png` |
| wie rear-wing.png | `ref-rear` | `nachher-ref-rear.png` |
| wie rear-3q-high-ig.png | `ref-rear-high` | `nachher-ref-rear-high.png` |

Vergleiche: `vergleich-vorher-nachher.png`, `vergleich-referenz-front.png`, `vergleich-referenz-heck.png`.

## Geändert

1. **Scheinwerfer bündig:** Die Abdeckung ist ein Flächennetz, das senkrecht auf die Kotflügelfläche projiziert wird. Damit gibt es keine Kuppel mehr. Die Form ist ein geneigtes Oval mit dunklem Rand und liegt so tief, dass sie die Kotflügelkuppe nicht überschreitet.
2. **Haubenvorderkante:** Statt der V-Kante läuft die Vorderkante jetzt im Bogen. Die Fuge liegt zwischen den Scheinwerfern, und die Front ist im Grundriss rund.
3. **Kotflügel** stehen sichtbar über der Haube.
4. **Rückleuchten nach rear-wing.png und rear-3q-high-ig.png:** innen hoch und rund, nach außen schmaler und um die Ecke gezogen. Der helle Streifen liegt oben und nimmt etwa 55 % der Höhe ein.
5. **Handy-Hochformat:** Im Hochformat ist die Startkamera 1,7× weiter weg, bei gleicher Blickrichtung. Der Innenraum hat ein breiteres Sichtfeld (85° statt 62°).

## Handy-Hochformat (390 × 844, Touch)

| Prüfpunkt | Ergebnis | Datei |
|---|---|---|
| ganzes Auto im Startbild | ok (vorher abgeschnitten, jetzt korrigiert) | `mobil-1-start.png` |
| Bedienelemente erreichbar | ok: 6 Tasten in 2 Reihen oben, je 40 px hoch | `mobil-1-start.png` |
| Drehen (1 Finger) | ok | `mobil-2-gedreht.png` |
| Zoomen (2 Finger) | ok | `mobil-3-gezoomt.png` |
| Innenraum rein | ok | `mobil-4-innen.png` |
| zurück („Ansicht“) | ok | `mobil-5-zurueck.png` |

Übersicht: `mobil-uebersicht.png`. Keine Skriptfehler in der Konsole. Der Hinweistext ist auf dem Handy ausgeblendet. Er enthält zwar „Scrollen“, das ist dort aber nicht sichtbar.

## Annahmen (nicht durch Fotos belegt)

- **Heckschürze:** Form, Lüftungsschlitze und Diffusor sind geschätzt.
- **Auspuff:** Doppelrohr mittig unter dem Kennzeichen. Das ist durch rear-3q-low-ig.png gestützt, die Rohrform selbst ist aber geschätzt.
- **Kennzeichen hinten:** Lage mittig unten nach den IG-Fotos, die Höhe ist geschätzt.
- **Rückleuchten:** Innenkontur und die Proportion des hellen Streifens sind geschätzt. Die LED-Grafik ist nicht modelliert.
- **Motordeckel:** Lamellen und Flügelstützen sind vereinfacht.
- **Scheinwerfer-Innenleben:** stilisierte Textur (Projektor und Ring), keine echte Optik.
- **Felgen:** Die IG-Fotos zeigen inzwischen schwarze Felgen, das Modell hat noch silberne BBS-artige wie auf den älteren Fotos.

## Offene Formpunkte (bewusst nicht angefasst, keine Detailarbeit in dieser Runde)

- Seitenansicht: Die Dachlinie wirkt lang und flach, der 911-typische Buckel fehlt noch.
- Die Nase ist in der Seitenansicht zu hoch und steil.
- Die Frontschürze liest sich noch als gerahmter Grill (Kappe plus dunkle Gitterflächen).
- Aus hohen Blickwinkeln wirken Dach und Heckscheibe zu durchsichtig, man sieht die Sitze.
- Die untere Heckpartie ist eine flache Fläche.

---

# Runde 3 – Silhouette (Dachbogen, Haube/Nase, oberes Heck/Flügel) + Wappen

Prüfung in mattem Grau ohne Lackreflexe: `qc1.html?pruef=<ansicht>&matt`. Neue Referenzansichten: `ref-rear-low` (wie rear-3q-low-ig.png) und `ref-front-left` (wie front-3q-left.png).

| Vergleich | Datei |
|---|---|
| Seite matt + Heck schräg (rear-3q-low-ig.png) | `r3-matt-seite-heck.png` |
| Front matt (front-3q-left.png, front-3q-high.png) | `r3-matt-front.png` |
| Flügel/Heck matt (rear-wing.png, rear-3q-high-ig.png) | `r3-matt-fluegel.png` |
| Runde 2 → Runde 3, Lack | `r3-vorher-nachher.png` |
| Haube + Motordeckel offen (Teile wandern mit) | `r3-offen.png` |

Einzelbilder: `matt-*.png` und `r3-*.png`.

## Geändert

1. **Dach:** Ein durchgehender Bogen von der Windschutzscheibe über die Heckscheibe bis auf den Motordeckel, ohne Knick und ohne geraden Auslauf. Die C-Säule läuft länger in die hinteren Kotflügel aus (`mass.js`: `topY`, `cabin`).
2. **Haube und Nase:** Die Haube fällt gleichmäßig zur Front ab, statt vorne flach und hoch zu bleiben. Die Nase ist 3 cm tiefer, und die vorderen Kotflügelkuppen sind etwa 2 cm höher, sodass die Haube zwischen ihnen liegt. Der Lufteinlass unter der Haubenkante sitzt passend tiefer.
3. **Oberes Heck:**
   - Der Motordeckel steigt hinten zur Bürzelkante an.
   - Darunter liegt die sichtbare Stufe mit dunkler Stirnfläche und roter dritter Bremsleuchte.
   - Die Lamellen sind oben auf dem Deckel.
   - Das Flügelblatt ist tiefer und dicker, gewölbt und hat eine Abrisskante. Die Endplatten sind runder und kleiner.
   - Die Alu-Halter sind höher und haben große Dreiecksausschnitte.
   - Flügel, Halter und Lamellen öffnen mit dem Deckel.
4. **Wappen:** Klein und mittig vorn auf der Haube, es öffnet mit der Haube. Es ist vereinfacht gezeichnet (Schild mit Streifen und Mittelschild, kein Detailnachbau des Pferdes).

## Annahmen dieser Runde

- Die Dachhöhe und die Lage des Scheitels sind aus Schrägfotos geschätzt. Für die genauen Proportionen fehlt ein gerades Seitenfoto vom aktuellen Zustand.
- Die Höhe der Bürzelkante (ca. 4 cm über dem Deckel) und die Lage der Bremsleuchte sind geschätzt.
- Flügelhöhe, Profiltiefe (40 cm) und Größe der Endplatten sind aus rear-wing.png und rear-3q-low-ig.png geschätzt. Die Bohrungen der Halter sind nicht modelliert.

## Weiter offen

- Die untere Heckpartie ist eine flache, steile Fläche. Beim Original ist sie runder und eingezogen.
- Die Frontschürze liest sich noch als gerahmter Grill. Die Scheinwerfer wirken in Grau etwas aufgesetzt.
- Von oben sind Heckscheibe und Dach zu durchsichtig.
- Die Seitenscheiben sind ein einfaches Rechteck, die 997-typische Fensterlinie fehlt.
