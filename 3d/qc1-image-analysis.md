# Bildanalyse: Porsche 911 (997) „UL QC 1“ von Caner Kubukcu

Referenzen in `reference/qc1/`:
- `front-3q-left.png`: Haupt-Referenz, Front-3/4 von vorne rechts, niedrige Kamera.
- `front-3q-high.png`: Front-3/4, erhöhte Kamera.
- `rear-wing.png`: Heck links mit Flügel und Rückleuchte.
- `side-3q-lake.png`: Front-3/4 links mit Seitenlinie, ältere Konfiguration mit schwarzen Felgen.
- `interior-cockpit.png`, `interior-dash.png`: Innenraum.

Captions: „#997 #porsche #gt3rs #bbse88 #kwv3clubsport“ und „#porsche997gt3rs #bbs“.

## 1 Identifikation
- Was es ist: Sportwagen-Coupé, Porsche 911 der Generation 997 (Facelift-Scheinwerfer, siehe unten). Fahrzeug, Hard-Surface.
- primaryDomain: object. Konfidenz 0,9.
- Umbau:
  - GT3/GT3-RS-Aero-Frontschürze mit großem Mittel-Lufteinlass, zwei seitlichen Einlässen und schwarzer Spoilerlippe.
  - GT3-Heckflügel auf zwei durchbrochenen Aluminium-Schwanenhalsstützen (Inferenz: RS-Stil).
  - BBS E88, mehrteilig, silber, poliertes Felgenbett.
  - KW-V3-Gewindefahrwerk, tiefergelegt.

## 2 Form und Silhouette
- Spiegelsymmetrisch zur Längsachse.
- Verhältnisse (Inferenz, typische 997-Maße): Länge 4,46 m, Breite 1,81 m, Höhe ca. 1,26 m (tiefergelegt), Radstand 2,35 m.
- Formsprache organisch-glatt:
  - durchgehende Dachlinie (Fastback), die fließend ins Heck übergeht;
  - deutlich gewölbte vordere Kotflügel über den Scheinwerfern;
  - breite hintere Kotflügel-Schultern.
- Geometrie-Strategie: Karosserie als gelofteter Körper aus Querschnitten entlang der Längsachse, kein Quader. Anbauteile als Extrusionen und Primitive.

## 3 Zerlegung
- **Makro:** Karosserie, Fensterhaus/Glas, Frontschürze, Heckflügel, 4 Räder, Innenraum (aus Glas sichtbar).
- **Meso:**
  - Scheinwerfer (oval, geneigt);
  - LED-Tagfahrlicht-Leisten in der Schürze;
  - Haubenkante und Kofferraumdeckel-Fuge vorn;
  - Außenspiegel;
  - Türen mit Griffen;
  - Seitenschweller;
  - Rückleuchten (rot/klar, horizontal gestreckt);
  - Heckschürze mit Diffusor;
  - Doppelendrohr mittig (Inferenz GT3);
  - Flügelstützen, Flügelblatt mit Gurney-Kante;
  - Felge (Stern aus 10 Doppelspeichen) mit Reifen und Bremsscheibe.
- **Mikro:**
  - Gitter in den Lufteinlässen;
  - Kennzeichen „UL QC 1“ (als Platte ohne Schrift oder mit Text auf einer Canvas-Textur);
  - Scheibenwischer;
  - Sonnenblendstreifen oben in der Windschutzscheibe mit Schriftzug „CK PERFORMANCE“;
  - Felgenschrauben;
  - „GT3“-Schriftzug am Kotflügel/Heck (wird als markenbezogen weggelassen);
  - Wappen auf der Haube (wird als Markenlogo weggelassen und nur als neutraler Punkt angedeutet).

## 4 Räumliche Beziehungen
- `<Scheinwerfer, eingelassen in, vorderen Kotflügel>`: bündig.
- `<Frontschürze, stumpf angesetzt an, Karosserie>`: Lippe ragt nach vorn unten.
- `<Flügel, sitzt auf, Stützen>` und `<Stützen, verschraubt auf, Heckdeckel>`.
- `<Räder, in, Radkästen>`: Reifen füllen die Radkästen fast vollständig, wenig Luft, tiefergelegt.
- `<Außenspiegel, angesetzt an, A-Säulen-Fuß>`.
- `<Glas, bündig, Karosserie>`.

## 5 Materialien (PBR)
- **Lack:** Klarlack auf Schwarz. Albedo fast schwarz (#0a0b0d), metalness 0 bis 0,1, roughness 0,15, clearcoat 1, clearcoatRoughness 0,03. Starke Umgebungsspiegelung.
- **Glas:** dunkel getönt, transmission und Reflexion. Im Code als dunkles, halbtransparentes physikalisches Material.
- **Felgen:** Silber, metalness 1, roughness 0,25; Felgenbett poliert, roughness 0,1.
- **Reifen:** Gummi, schwarz, roughness 0,9.
- **Kunststoff** (Lippe, Gitter, Diffusor): schwarz, matt-satin, roughness 0,6.
- **Rückleuchte:** rotes, transparentes Acryl mit klarem Mittelstreifen.
- **Scheinwerfer:** klarer Polycarbonat-Deckel über verchromtem Reflektor.
- **Flügelstützen:** gebürstetes Aluminium, metalness 1, roughness 0,4.
- **Innenraum:** cognac/naturbraunes Leder, Albedo ca. #8a4f2a, roughness 0,55. Armaturenbrett, Lenkrad und Sitze sind komplett in Leder. Mittelkonsole schwarz/silber.

## 6 Farbe und Finish
- Karosserie: Schwarz Hochglanz.
- Kontrast: Silberfelgen, klare Scheinwerfer, roter Rückleuchtenkörper, Cognac-Innenraum durch die Scheiben.
- Weiße Schrift auf dunklem Blendstreifen.

## 7 Identitätsmerkmale
1. GT3-RS-Frontschürze mit Lippe.
2. Schwanenhals-Flügel mit durchbrochenen Alu-Stützen.
3. Silberne BBS-Mehrteiler mit Doppelspeichen.
4. Tieferlegung mit wenig Radkastenluft.
5. Cognac-Lederinnenraum.
6. Kennzeichen „UL QC 1“.
7. Blendstreifen „CK PERFORMANCE“.

## 8 Unsicherheiten
- Das Heck ist nur teilweise sichtbar (Detail Flügel und Rückleuchte). Endrohre und Diffusor-Layout sind nicht sichtbar, daher Inferenz.
- Felgen: In `side-3q-lake` sind sie schwarz mit roten Bremssätteln. Neueste Konfiguration laut Posts vom November 2025: silberne BBS. Umgesetzt wird silber.
- Exakte Maße stammen nicht aus den Bildern, sondern aus dem typischen 997-Maßstab (Inferenz).
- Innenraum nur aus Fahrerperspektive: Rücksitze und Türverkleidungen sind verborgen.
- Markenlogos (Wappen, „GT3“-Schrift) werden bewusst nicht nachgebaut.
