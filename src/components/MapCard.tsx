/**
 * Click-to-load Google Maps of the workshop (nothing is requested from Google before the click) and
 * a plain directions link. Coordinates from the company's Google Business Profile.
 */
import { MapPin, Navigation } from 'lucide-react'
import { track } from '../core/analytics'
import { ClickToLoadEmbed } from '../core/media/ClickToLoadEmbed'
import { ExternalLink } from '../core/media/links'
import { site } from '../core/runtime'
import { LINKS } from '../data/company'
import { Roofline } from './Roofline'

export function MapCard() {
  const a = site.business.address
  return (
    <div className="overflow-hidden border-2 border-ink bg-white">
      <ClickToLoadEmbed
        title={`Kartta: Fix & Drive, ${a.street}, ${a.postalCode} ${a.city}`}
        src={LINKS.mapsEmbed}
        buttonLabel="Näytä kartta"
        className="relative grid aspect-[4/3] place-content-center justify-items-center gap-4 overflow-hidden bg-ink px-6 text-center text-white sm:aspect-[16/9]"
        frameClassName="absolute inset-0 size-full border-0"
        buttonClassName="btn btn-primary"
      >
        <Roofline className="pointer-events-none absolute -bottom-4 -left-10 w-[34rem] max-w-none text-white/[0.07]" strokeWidth={3} />
        <div className="relative">
          <MapPin className="mx-auto size-9 text-red-glow" aria-hidden="true" />
          <p className="display mt-2 text-2xl text-white">Hirviseläntie 6, Kontioniemi</p>
          <p className="mx-auto mt-1 max-w-sm text-sm text-white/75">Kartta ladataan Google Mapsista vasta, kun avaat sen.</p>
        </div>
      </ClickToLoadEmbed>
      <div className="flex flex-wrap items-center justify-between gap-4 p-5">
        <address className="not-italic">
          <span className="font-bold">Fix & Drive Autokorjaamo Kyllönen</span>
          <br />
          {a.street}, {a.postalCode} {a.city}
        </address>
        <ExternalLink href={LINKS.directions} className="btn btn-ghost" onClick={() => track('directions_click', { location: 'map' })}>
          <Navigation className="size-[1.05em]" aria-hidden="true" />
          Katso reittiohjeet
        </ExternalLink>
      </div>
    </div>
  )
}
