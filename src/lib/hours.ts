// Öffnungszeiten und Offen/Geschlossen-Status, immer in Laichinger Zeit (Europe/Berlin)
export type Day = readonly [name: string, opens: number | null, closes: number | null]

export const HOURS: readonly Day[] = [
  ['Montag', 9, 18], ['Dienstag', 9, 18], ['Mittwoch', 9, 18], ['Donnerstag', 9, 18], ['Freitag', 9, 18],
  ['Samstag', 10, 12], ['Sonntag', null, null],
]

/** Wochentag (0 = Montag) und Stunde als Dezimalzahl in Berlin, egal in welcher Zeitzone das Gerät steht */
export function berlin(d = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' })
    .formatToParts(d).map(x => [x.type, x.value]))
  return { day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(p.weekday), h: +p.hour + +p.minute / 60 }
}

export function status(d = new Date()) {
  const { day, h } = berlin(d), [, o, c] = HOURS[day]
  if (o != null && c != null && h >= o && h < c) return { open: true, text: `Jetzt geöffnet bis ${c}:00 Uhr` }
  if (o != null && h < o) return { open: false, text: `Öffnet heute um ${o}:00 Uhr` }
  for (let i = 1; i <= 7; i++) {
    const [name, no] = HOURS[(day + i) % 7]
    if (no != null) return { open: false, text: `Geschlossen · öffnet ${i === 1 ? 'morgen' : name} um ${no}:00 Uhr` }
  }
  return { open: false, text: 'Geschlossen' }
}

export const span = ([, o, c]: Day) => (o == null ? 'geschlossen' : `${String(o).padStart(2, '0')}–${c} Uhr`)
