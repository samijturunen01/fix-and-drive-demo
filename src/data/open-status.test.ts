import { describe, expect, it } from 'vitest'
import { HOURS, HOURS_ROWS } from './company'
import { helsinkiParts, openStatus } from './open-status'

/** A UTC instant from a Finnish wall-clock time (+02:00 in winter, +03:00 in summer). */
const fi = (isoLocal: string, offset: '+02:00' | '+03:00') => new Date(`${isoLocal}${offset}`)

describe('helsinkiParts', () => {
  it('uses Finnish time whatever the machine time zone', () => {
    expect(helsinkiParts(fi('2026-12-21T16:00:00', '+02:00'))).toEqual({ weekday: 1, minutes: 960 })
    expect(helsinkiParts(new Date('2026-12-21T14:00:00Z'))).toEqual({ weekday: 1, minutes: 960 })
  })
  it('follows summer time', () => {
    // 13:00 UTC in July is 16:00 in Finland (UTC+3).
    expect(helsinkiParts(new Date('2026-07-06T13:00:00Z'))).toEqual({ weekday: 1, minutes: 960 })
  })
})

describe('openStatus (winter time)', () => {
  it('weekday before opening', () => {
    expect(openStatus(fi('2026-12-21T15:59:00', '+02:00'))).toEqual({ state: 'later', text: 'Palvelemme tänään klo 16 alkaen' })
  })
  it('exactly at opening time', () => {
    expect(openStatus(fi('2026-12-21T16:00:00', '+02:00'))).toEqual({ state: 'open', text: 'Palvelemme nyt – tänään klo 21 asti' })
  })
  it('one minute before closing', () => {
    expect(openStatus(fi('2026-12-21T20:59:00', '+02:00')).state).toBe('open')
  })
  it('exactly at closing time and after closing', () => {
    expect(openStatus(fi('2026-12-21T21:00:00', '+02:00'))).toEqual({ state: 'closed', text: 'Palvelemme taas huomenna klo 16' })
    expect(openStatus(fi('2026-12-21T23:30:00', '+02:00'))).toEqual({ state: 'closed', text: 'Palvelemme taas huomenna klo 16' })
  })
  it('early morning on a weekday', () => {
    expect(openStatus(fi('2026-12-22T07:00:00', '+02:00'))).toEqual({ state: 'later', text: 'Palvelemme tänään klo 16 alkaen' })
  })
  it('Friday evening after closing points to the weekend', () => {
    expect(openStatus(fi('2026-12-25T21:00:00', '+02:00'))).toEqual({ state: 'closed', text: 'Palvelemme taas huomenna – kellon ympäri' })
  })
  it('weekend: open round the clock', () => {
    expect(openStatus(fi('2026-12-26T00:00:00', '+02:00'))).toEqual({ state: 'open', text: 'Palvelemme nyt – koko viikonlopun kellon ympäri' })
    expect(openStatus(fi('2026-12-26T03:15:00', '+02:00')).state).toBe('open')
    expect(openStatus(fi('2026-12-27T23:59:00', '+02:00'))).toEqual({ state: 'open', text: 'Palvelemme nyt – tänään keskiyöhön asti' })
  })
  it('Monday just after midnight waits for the evening', () => {
    expect(openStatus(fi('2026-12-28T00:00:00', '+02:00'))).toEqual({ state: 'later', text: 'Palvelemme tänään klo 16 alkaen' })
  })
})

describe('openStatus (summer time)', () => {
  it('opens and closes on Finnish summer time', () => {
    expect(openStatus(new Date('2026-07-06T12:59:00Z')).state).toBe('later') // 15:59 in Finland
    expect(openStatus(new Date('2026-07-06T13:00:00Z')).state).toBe('open') // 16:00
    expect(openStatus(new Date('2026-07-06T18:00:00Z')).state).toBe('closed') // 21:00
  })
})

describe('hours data', () => {
  it('the visible list matches the hours used by the live status', () => {
    for (const d of [1, 2, 3, 4, 5] as const) expect(HOURS[d]).toEqual({ start: 960, end: 1260 })
    for (const d of [0, 6] as const) expect(HOURS[d]).toEqual({ start: 0, end: 1440 })
    expect(HOURS_ROWS[0].hours).toBe('klo 16⁠–⁠21')
    expect(HOURS_ROWS[1].hours).toBe('kellon ympäri')
  })
})
