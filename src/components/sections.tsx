/**
 * Recurring page sections: the closing call to action, the quick-facts strip and the tyre brand row.
 */
import type { ReactNode } from 'react'
import { asset } from '../core/runtime'
import { BOOK } from '../layout/Layout'
import { TYRE_BRANDS } from '../data/company'
import { HoursList } from './HoursList'
import { Roofline } from './Roofline'
import { CallButton, Cta } from './ui'

/** Closing CTA: black panel, red roofline, the phone number first. */
export function ClosingCta({
  title = 'Soita tai laita viesti – sovitaan aika',
  text = 'Kerro, mitä autolle pitää tehdä, niin sovitaan sopiva ilta tai viikonloppu. Tarvittaessa haemme auton Kontiolahdelta, Lehmosta tai Joensuusta.',
  formTo = BOOK,
  location,
}: {
  title?: ReactNode
  text?: ReactNode
  formTo?: string
  location: string
}) {
  return (
    <section aria-labelledby={`cta-${location}`} className="relative isolate overflow-hidden bg-ink text-white">
      <Roofline className="pointer-events-none absolute -right-16 -bottom-10 -z-10 w-[52rem] max-w-none text-red/25" strokeWidth={5} />
      <div className="container-x grid gap-12 py-20 sm:py-24 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.9fr)] lg:items-end">
        <div>
          <p className="tag">Varaa aika</p>
          <h2 id={`cta-${location}`} className="mt-4 max-w-3xl text-[clamp(2rem,4.8vw,3.8rem)] text-white">
            {title}
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-white/85 sm:text-xl">{text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <CallButton location={`cta_${location}`} />
            <Cta to={formTo} variant="ghost-light" track={[`cta_${location}`, 'varaa_aika']}>
              Jätä ajanvarauspyyntö
            </Cta>
          </div>
        </div>
        <div className="border-2 border-white/20 bg-ink-2 p-6 sm:p-7">
          <h3 className="text-xl text-white">Palvelemme</h3>
          <HoursList tone="dark" className="mt-1" />
        </div>
      </div>
    </section>
  )
}

/** Quick facts under the hero: the things a caller wants to know first. */
export function FactStrip({ items }: { items: ReadonlyArray<{ value: ReactNode; label: ReactNode }> }) {
  return (
    <ul className="grid grid-cols-2 border-y-[3px] border-ink bg-white lg:grid-cols-4">
      {items.map((f, i) => (
        <li key={i} className={`border-ink/12 px-5 py-6 sm:px-8 sm:py-8 ${i % 2 === 1 ? 'border-l' : ''} ${i > 1 ? 'border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''}`}>
          <p className="price text-[clamp(1.5rem,3.4vw,2.4rem)] leading-none text-red-deep">{f.value}</p>
          <p className="mt-2 text-[0.95rem] leading-snug text-ink-soft">{f.label}</p>
        </li>
      ))}
    </ul>
  )
}

/** Tyre brand logos at equal visual weight (equal area), one neutral colour. Names stay as text. */
export function BrandRow({ className = '' }: { className?: string }) {
  const AREA = 2600 // px² per logo
  return (
    <ul className={`flex flex-wrap items-center gap-x-12 gap-y-8 ${className}`} aria-label="Rengasmerkkejä valikoimassamme">
      {TYRE_BRANDS.map((b) => {
        const ratio = b.width / b.height
        const h = Math.round(Math.sqrt(AREA / ratio))
        const w = Math.round(h * ratio)
        return (
          <li key={b.name}>
            <img src={asset(b.file)} alt={b.name} width={w} height={h} loading="lazy" style={{ width: w, height: h }} />
          </li>
        )
      })}
    </ul>
  )
}
