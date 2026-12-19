import { HOLIDAY_NOTE, HOURS_ROWS } from '../data/company'
import { OpenStatusLine } from './OpenStatus'

/** Opening hours from the same data as the live status, with the holiday note. */
export function HoursList({ tone = 'light', className = '', note = true, compact = false }: { tone?: 'light' | 'dark'; className?: string; note?: boolean; compact?: boolean }) {
  const dark = tone === 'dark'
  return (
    <div className={className}>
      <dl className={`divide-y ${dark ? 'divide-white/15' : 'divide-ink/12'}`}>
        {HOURS_ROWS.map((r) => (
          <div key={r.days} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-0.5 py-3">
            <dt className={dark ? 'text-white/85' : 'text-ink-soft'}>{compact ? r.short : r.days}</dt>
            <dd className={`price text-xl ${dark ? 'text-white' : 'text-ink'}`}>{r.hours}</dd>
          </div>
        ))}
      </dl>
      <OpenStatusLine tone={dark ? 'dark' : 'light'} className={`mt-3 font-semibold ${dark ? 'text-white' : 'text-ink'}`} />
      {note && <p className={`mt-2 text-sm ${dark ? 'text-white/70' : 'text-ink-soft'}`}>{HOLIDAY_NOTE}</p>}
    </div>
  )
}
