// Unit tests for lib/dateOnly.ts. `npm test` runs them in India, Toronto and Vancouver time zones:
// a saved date must show as the same day in all three.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { formatDateOnly, parseDateOnly } from './dateOnly'

const SHORT: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' }
const LONG: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' }

test('a saved day shows as that same day (default format, as on the Leave page)', () => {
  assert.equal(formatDateOnly('2026-12-23'), '23/12/2026')
  assert.equal(formatDateOnly('2026-01-05'), '5/1/2026')
})

test('a saved day shows as that same day (short and long formats)', () => {
  assert.equal(formatDateOnly('2026-12-23', SHORT), '23 Dec 2026')
  assert.equal(formatDateOnly('1995-05-17', LONG), '17 May 1995')
})

test('first and last days of a month and a year', () => {
  assert.equal(formatDateOnly('2026-12-31'), '31/12/2026')
  assert.equal(formatDateOnly('2027-01-01'), '1/1/2027')
  assert.equal(formatDateOnly('2026-03-01'), '1/3/2026')
  assert.equal(formatDateOnly('2026-11-30', SHORT), '30 Nov 2026')
})

test('leap day', () => {
  assert.equal(formatDateOnly('2028-02-29', SHORT), '29 Feb 2028')
})

test('parseDateOnly reads the calendar day, not midnight UTC', () => {
  const d = parseDateOnly('2026-12-23')
  assert.ok(d)
  assert.equal(d.getFullYear(), 2026)
  assert.equal(d.getMonth(), 11)
  assert.equal(d.getDate(), 23)
})

test('parseDateOnly refuses text that is not a real YYYY-MM-DD day', () => {
  assert.equal(parseDateOnly('2026-02-30'), null)
  assert.equal(parseDateOnly('2026-13-01'), null)
  assert.equal(parseDateOnly('2026-12-23T10:00:00Z'), null)
  assert.equal(parseDateOnly('23/12/2026'), null)
  assert.equal(parseDateOnly(''), null)
})

test('anything that is not a plain day is formatted exactly as before', () => {
  for (const value of ['2026-12-23T10:00:00Z', '2026-02-30', 'not a date']) {
    assert.equal(formatDateOnly(value), new Date(value).toLocaleDateString('en-IN'))
    assert.equal(formatDateOnly(value, SHORT), new Date(value).toLocaleDateString('en-IN', SHORT))
  }
})
