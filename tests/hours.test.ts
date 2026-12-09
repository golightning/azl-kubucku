import { test } from 'node:test'
import assert from 'node:assert/strict'
import { status } from '../src/lib/hours.ts'

const at = (iso: string) => status(new Date(iso))

test('werktags in der Öffnungszeit offen', () => assert.equal(at('2026-12-09T10:00:00+01:00').open, true))
test('vor Öffnung: öffnet heute', () => assert.match(at('2026-12-09T07:30:00+01:00').text, /heute um 9:00/))
test('Samstag nach 12 Uhr zu, öffnet Montag', () => {
  const s = at('2026-12-12T13:00:00+01:00')
  assert.equal(s.open, false)
  assert.match(s.text, /Montag/)
})
test('Sonntag: öffnet morgen', () => assert.match(at('2026-12-13T12:00:00+01:00').text, /morgen um 9:00/))
test('Zeitzone des Geräts egal (UTC-Eingabe, Berlin-Zeit 18:30)', () => assert.equal(at('2026-12-09T17:30:00Z').open, false))
