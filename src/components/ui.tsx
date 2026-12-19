/**
 * Shared building blocks: CTA links, the phone CTA, section headings, price lists, FAQ, the subpage
 * band with the roofline edge, and image frames with the "Kuvituskuva" label for stock photos.
 */
import { ArrowRight, ChevronDown, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ctaClick, PhoneLink } from '../core/media/links'
import { PageBand, type PageBandProps } from '../core/media/PageBand'
import { ResponsiveImage, type ImageName } from '../core/media/ResponsiveImage'
import { site } from '../core/runtime'
import type { PriceRow } from '../data/company'
import type { Faq } from '../data/faq'
import { Roofline, RooflineEdge } from './Roofline'

type Variant = 'primary' | 'ghost' | 'ghost-light' | 'white'

/** Internal CTA link styled as a button. */
export function Cta({
  to,
  children,
  variant = 'primary',
  track,
  className = '',
  arrow = true,
}: {
  to: string
  children: ReactNode
  variant?: Variant
  track?: [location: string, label: string]
  className?: string
  arrow?: boolean
}) {
  return (
    <Link to={to} className={`btn btn-${variant} ${className}`} onClick={track ? ctaClick(track[0], track[1]) : undefined}>
      <span>{children}</span>
      {arrow && <ArrowRight className="arrow size-[1.1em]" aria-hidden="true" />}
    </Link>
  )
}

/** The phone number as a button: the workshop's main booking channel. */
export function CallButton({ location, variant = 'primary', className = '', label }: { location: string; variant?: Variant; className?: string; label?: ReactNode }) {
  return (
    <PhoneLink phone={site.business.phone} location={location} className={`btn btn-${variant} ${className}`}>
      <Phone className="size-[1.05em]" aria-hidden="true" />
      <span>{label ?? <>Soita <span className="nowrap">{site.business.phone}</span></>}</span>
    </PhoneLink>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  id,
  tone = 'light',
  className = '',
}: {
  eyebrow?: ReactNode
  title: ReactNode
  lead?: ReactNode
  id?: string
  tone?: 'light' | 'dark'
  className?: string
}) {
  const dark = tone === 'dark'
  return (
    <div className={`max-w-3xl ${className}`}>
      {eyebrow && <p className="tag">{eyebrow}</p>}
      <h2 id={id} className={`mt-4 text-[clamp(1.9rem,4.4vw,3.4rem)] ${dark ? 'text-white' : 'text-ink'}`}>
        {title}
      </h2>
      {lead && <p className={`mt-4 text-lg sm:text-xl ${dark ? 'text-white/85' : 'text-ink-soft'}`}>{lead}</p>}
    </div>
  )
}

export function PriceList({ rows, tone = 'light', className = '' }: { rows: readonly PriceRow[]; tone?: 'light' | 'dark'; className?: string }) {
  const dark = tone === 'dark'
  return (
    <dl className={`divide-y ${dark ? 'divide-white/15' : 'divide-ink/12'} ${className}`}>
      {rows.map((r) => (
        <div key={r.label + r.price} className="flex items-baseline justify-between gap-x-6 gap-y-1 py-3.5">
          <dt className={dark ? 'text-white' : 'text-ink'}>
            <span className="font-semibold">{r.label}</span>
            {r.detail && <span className={`block text-sm ${dark ? 'text-white/70' : 'text-ink-soft'}`}>{r.detail}</span>}
          </dt>
          <dd className={`price text-2xl ${dark ? 'text-red-glow' : 'text-red-deep'}`}>{r.price}</dd>
        </div>
      ))}
    </dl>
  )
}

export function FaqList({ items, className = '' }: { items: readonly Faq[]; className?: string }) {
  return (
    <div className={`divide-y divide-ink/12 border-y border-ink/12 ${className}`}>
      {items.map((f) => (
        <details key={f.question} className="group">
          <summary className="flex min-h-14 list-none items-center justify-between gap-4 py-4 text-lg font-bold text-ink transition-colors hover:text-red-deep [&::-webkit-details-marker]:hidden">
            <span>{f.question}</span>
            <ChevronDown className="size-5 shrink-0 text-red transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <p className="max-w-3xl pb-5 text-ink-soft">{f.answer}</p>
        </details>
      ))}
    </div>
  )
}

/** A check-marked list in the brand's slanted style. */
export function CheckList({ items, tone = 'light', className = '' }: { items: readonly ReactNode[]; tone?: 'light' | 'dark'; className?: string }) {
  return (
    <ul className={`grid gap-2.5 ${className}`}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-[0.55em] h-[0.55em] w-[1.1em] shrink-0 -skew-x-12 bg-red" aria-hidden="true" />
          <span className={tone === 'dark' ? 'text-white/90' : 'text-ink'}>{item}</span>
        </li>
      ))}
    </ul>
  )
}

/** A photo in a sized frame; illustrative stock photos carry a visible "Kuvituskuva" label. */
export function Photo({
  name,
  alt,
  sizes,
  stock = false,
  className = '',
  imgClassName = 'size-full object-cover',
  wipe = true,
}: {
  name: ImageName
  alt: string
  sizes: string
  stock?: boolean
  className?: string
  imgClassName?: string
  wipe?: boolean
}) {
  return (
    <figure className={`relative overflow-hidden bg-ink-2 ${className}`} data-wipe={wipe ? '' : undefined}>
      <ResponsiveImage name={name} alt={alt} sizes={sizes} fill className="absolute inset-0" imgClassName={imgClassName} />
      {stock && <figcaption className="stock-label">Kuvituskuva</figcaption>}
    </figure>
  )
}

/** Brand defaults for every subpage band: ink scrim from the text side, red tag, roofline edge. */
export function Band({ edgeColor = 'text-paper', ...props }: PageBandProps & { edgeColor?: string }) {
  return (
    <PageBand
      scrim={props.image ? 'start' : 'none'}
      scrimStrength={0.86}
      motif={
        <>
          {!props.image && (
            <Roofline className="pointer-events-none absolute right-[-6rem] bottom-2 w-[44rem] max-w-none text-red/35 sm:right-[-2rem] sm:w-[58rem]" strokeWidth={5} />
          )}
          <RooflineEdge className={edgeColor} />
        </>
      }
      motifPlacement="bottom-edge"
      className="[--band-bg:var(--color-ink)] [--band-content-max:78rem] [--band-gap:0.85rem] [--band-pad-x:clamp(1.25rem,4vw,2.5rem)] [--band-pad-y:clamp(2.6rem,7svh,4.2rem)] [--band-scrim-color:var(--color-ink)] [--band-text-max:46rem]"
      classNames={{
        eyebrow: 'tag',
        title: 'text-[clamp(2.05rem,5.6vw,4.3rem)] text-white',
        lead: 'max-w-2xl text-lg text-white/90 sm:text-xl',
        actions: 'pt-1',
      }}
      breadcrumbs={{ className: 'text-sm text-white/80', linkClassName: 'underline underline-offset-4 hover:text-white' }}
      {...props}
    />
  )
}
