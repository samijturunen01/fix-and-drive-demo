import type { ReactNode } from 'react'
import { ClosingCta } from '../components/sections'
import { Band, CallButton, Cta, PriceList } from '../components/ui'
import { LIGHTS_OFFER, OIL_PRICES, PICKUP_PRICES, RIM_PRICES, TYRE_PRICES, VAT_NOTE, WORKSHOP_PRICES } from '../data/company'
import { BOOK } from '../layout/Layout'

function PriceBlock({ id, title, children, className = '' }: { id: string; title: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-otsikko`} className={`scroll-mt-24 border-2 border-ink bg-white p-6 sm:p-8 ${className}`}>
      <h2 id={`${id}-otsikko`} className="text-[1.6rem] text-ink sm:text-[1.9rem]">
        {title}
      </h2>
      {children}
    </section>
  )
}

export function Hinnasto() {
  return (
    <>
      <Band
        eyebrow="Hinnasto"
        title="Hinnat näkyvillä"
        lead="Korjaukset 60 €/h, öljynvaihto alk. 82 € ja renkaanvaihto 30 €. Kaikki hinnat sisältävät alv:n 25,5 %."
        actions={
          <>
            <CallButton location="band_hinnasto" />
            <Cta to={BOOK} variant="ghost-light" track={['band_hinnasto', 'varaa_aika']}>
              Varaa aika
            </Cta>
          </>
        }
      />

      <div className="container-x grid gap-6 py-16 sm:py-20 lg:grid-cols-2">
        <PriceBlock id="korjaamo" title="Huollot ja korjaukset">
          <PriceList rows={WORKSHOP_PRICES} className="mt-3" />
        </PriceBlock>

        <PriceBlock id="nouto" title="Noutopalvelu">
          <p className="mt-2 text-ink-soft">Haemme auton korjaamolle. Sovi nouto samalla, kun varaat ajan.</p>
          <PriceList rows={PICKUP_PRICES} className="mt-2" />
        </PriceBlock>

        <PriceBlock id="oljynvaihto" title="Öljynvaihtohinnasto" className="lg:col-span-2">
          <p className="mt-2 max-w-3xl text-ink-soft">Öljynvaihdon hinta määräytyy autosi vaatiman öljylaadun mukaan. Suluissa lisäöljyn litrahinta. Tarkista oikea laatu huoltokirjasta – tai kysy meiltä.</p>
          <div className="mt-5 grid gap-x-10 md:grid-cols-2">
            {OIL_PRICES.map((o) => (
              <div key={o.oil} className="border-t border-ink/12 py-4">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-xl text-ink">
                    <span className="nowrap">{o.oil}</span>
                  </h3>
                  <p className="price text-2xl text-red-deep">{o.price}</p>
                </div>
                <p className="text-sm font-semibold text-ink">{o.extra}</p>
                <p className="mt-1 text-sm break-words text-ink-soft">{o.specs}</p>
              </div>
            ))}
          </div>
        </PriceBlock>

        <PriceBlock id="renkaat" title="Rengastyöt">
          <PriceList rows={TYRE_PRICES} className="mt-3" />
          <h3 className="mt-6 text-lg text-ink">Vanteelle asennus ja tasapainotus</h3>
          <PriceList rows={RIM_PRICES} className="mt-1" />
        </PriceBlock>

        <PriceBlock id="varusteet" title="Lisävarusteet">
          <PriceList rows={[{ label: LIGHTS_OFFER.label, price: LIGHTS_OFFER.price, detail: LIGHTS_OFFER.detail }]} className="mt-3" />
          <p className="mt-4 text-ink-soft">
            Lämmityslaitteiden asennuksista, akuista ja uusista renkaista teemme tarjouksen – kysy hinta omaan autoosi.
          </p>
        </PriceBlock>

        <div className="lg:col-span-2">
          <p className="text-ink-soft">{VAT_NOTE} Pidätämme oikeuden hinnanmuutoksiin.</p>
        </div>
      </div>

      <ClosingCta location="hinnasto" title="Kysy hinta omaan autoosi" />
    </>
  )
}
