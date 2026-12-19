/**
 * Live service status ("Palvelemme nyt – klo 21 asti") in Finnish time (Europe/Helsinki), whatever
 * the visitor's own time zone. Pure functions over HOURS (the same data as the visible hours list);
 * the component re-evaluates them every full minute and when the tab becomes visible again.
 */
import { HOURS, type Weekday } from './company'

export interface HelsinkiParts {
  weekday: Weekday
  minutes: number
}

const fmt = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Helsinki',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
  weekday: 'short',
})

const WD: Record<string, Weekday> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }

export function helsinkiParts(date: Date): HelsinkiParts {
  const p = Object.fromEntries(fmt.formatToParts(date).map((x) => [x.type, x.value]))
  return { weekday: WD[p.weekday], minutes: Number(p.hour) * 60 + Number(p.minute) }
}

const WEEKDAY_ADESSIVE: Record<Weekday, string> = {
  0: 'sunnuntaina',
  1: 'maanantaina',
  2: 'tiistaina',
  3: 'keskiviikkona',
  4: 'torstaina',
  5: 'perjantaina',
  6: 'lauantaina',
}

const hhmm = (m: number) => (m % 60 === 0 ? `${m / 60}` : `${Math.floor(m / 60)}.${String(m % 60).padStart(2, '0')}`)

const next = (d: Weekday, n: number) => (((d + n) % 7) as Weekday)

/** A day whose hours run to midnight and continue from midnight the next day. */
const runsOver = (d: Weekday) => HOURS[d]?.end === 1440 && HOURS[next(d, 1)]?.start === 0

export type OpenStatus =
  | { state: 'open'; text: string }
  | { state: 'later'; text: string }
  | { state: 'closed'; text: string }

export function openStatus(now: Date): OpenStatus {
  const { weekday, minutes } = helsinkiParts(now)
  const today = HOURS[weekday]

  if (today && minutes >= today.start && minutes < today.end) {
    if (today.start === 0 && today.end === 1440) {
      // Round-the-clock day: the weekend (Saturday runs on into Sunday).
      return { state: 'open', text: runsOver(weekday) ? 'Palvelemme nyt – koko viikonlopun kellon ympäri' : 'Palvelemme nyt – tänään keskiyöhön asti' }
    }
    return { state: 'open', text: `Palvelemme nyt – tänään klo ${hhmm(today.end)} asti` }
  }

  if (today && minutes < today.start) return { state: 'later', text: `Palvelemme tänään klo ${hhmm(today.start)} alkaen` }

  for (let offset = 1; offset <= 7; offset++) {
    const day = next(weekday, offset)
    const h = HOURS[day]
    if (!h) continue
    const when = offset === 1 ? 'huomenna' : WEEKDAY_ADESSIVE[day]
    const from = h.start === 0 && h.end === 1440 ? `${when} – kellon ympäri` : `${when} klo ${hhmm(h.start)}`
    return { state: 'closed', text: `Palvelemme taas ${from}` }
  }
  return { state: 'closed', text: 'Katso palveluajat' }
}
