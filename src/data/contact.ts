// Fakten laut Google-Unternehmensprofil und Instagram, Stand 09.12.2026 (siehe PRODUCT.md)
export const SITE = 'https://azlkubukcu.de' // shortcut: Zieldomain angenommen (alte Seite offline), bei Go-live prüfen
export const TEL = 'tel:+4973335017'
export const TEL_LABEL = '07333 5017'
export const FAX_LABEL = '07333 4255'
export const MAIL = 'info@azlkubukcu.de'
// WhatsApp-Nummer liefert der Inhaber. Solange null, zeigen die Seiten statt WhatsApp „Route planen“.
export const WA: string | null = null // Format bei Lieferung: 'https://wa.me/49…'
export const INSTAGRAM = 'https://www.instagram.com/_ck.performance_/'
export const ROUTE = 'https://www.google.com/maps/dir/?api=1&destination=AZL+Kubukcu+Gottlieb-Daimler-Stra%C3%9Fe+16+89150+Laichingen'
export const OWNER = 'Halil Kubukcu'
export const ADDRESS = { street: 'Gottlieb-Daimler-Straße 16', city: '89150 Laichingen' }

// Echte Google-Rezensionen, gekürzt
export const REVIEWS = [
  { q: 'Diese Werkstatt hat mir wirklich den Urlaub gerettet! Ich hatte ein Softwareproblem am Auto und mir wurde extrem schnell, unkompliziert und vor allem zuverlässig geholfen.', n: 'E. Kneer' },
  { q: 'Ich hatte am Freitagmittag auf der Autobahn Probleme mit der Lichtmaschine, 500 km von zu Hause entfernt. Mit Google eine Werkstatt gesucht und zum Glück diese gefunden.', n: 'Norbert' },
  { q: 'Ich habe mein RS-Modell für einen kompletten Kundendienst und den Wechsel der Bremsen abgegeben und bin mehr als begeistert.', n: 'Ridvan Ozdemir' },
]
