import { ArrowRight, Car, Route, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router'
import { Hero } from '../components/Hero'
import { Reviews } from '../components/Reviews'
import { Roofline } from '../components/Roofline'
import { ClosingCta, FactStrip } from '../components/sections'
import { ServiceSelector } from '../components/ServiceSelector'
import { CheckList, Cta, PriceList, SectionHeading } from '../components/ui'
import { ExternalLink } from '../core/media/links'
import { LINKS, OIL_PRICES, PICKUP_PRICES } from '../data/company'

export function Home() {
  return (
    <>
      <Hero />

      <FactStrip
        items={[
          { value: '60 €/h', label: 'huollot ja korjaukset, sis. alv 25,5 %' },
          { value: '16⁠–⁠21', label: 'arkisin – viikonloppuisin kellon ympäri' },
          { value: '30 €', label: 'renkaanvaihto, tasapainotus 7 €/kpl' },
          { value: '20 €', label: 'vikakoodien luku' },
        ]}
      />

      <section aria-labelledby="palvelut" className="py-20 sm:py-28">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              id="palvelut"
              eyebrow="Tarjoamme"
              title="Korjaamo- ja rengaspalvelut samasta pajasta"
              lead="Määräaikaishuollosta jakopäähän ja vikakoodeista renkaisiin. Valitse palvelu ja katso, mitä se sisältää."
            />
            <Cta to="/huolto-ja-korjaus" variant="ghost" className="hidden lg:inline-flex" track={['home_services', 'kaikki_palvelut']}>
              Kaikki palvelut
            </Cta>
          </div>
          <div className="mt-12">
            <ServiceSelector />
          </div>
        </div>
      </section>

      {/* Iltakorjaamo: the workshop's real difference – evenings, weekends and pick-up. */}
      <section aria-labelledby="illat" className="relative isolate overflow-hidden bg-ink text-white">
        <Roofline className="pointer-events-none absolute top-10 -left-40 -z-10 w-[60rem] max-w-none text-white/[0.05]" strokeWidth={3} />
        <div className="container-x grid gap-14 py-20 sm:py-28 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <p className="tag">Iltaisin ja viikonloppuisin</p>
            <h2 id="illat" className="mt-4 text-[clamp(2rem,4.8vw,3.8rem)] text-white">
              Korjaamo, joka on auki, kun sinä pääset töistä
            </h2>
            <p className="mt-5 max-w-xl text-lg text-white/85 sm:text-xl">
              Toimintamme ajoittuu iltoihin ja viikonloppuihin: arkisin palvelemme klo 16⁠–⁠21 ja viikonloppuisin kellon ympäri. Auton voi tuoda päivän päätteeksi – ei
              tarvitse ottaa vapaata töistä.
            </p>
            <CheckList
              tone="dark"
              className="mt-8 max-w-xl"
              items={[
                <>
                  <strong className="text-white">Noutopalvelu</strong> – haemme auton Kontiolahdelta, Lehmosta ja Joensuusta.
                </>,
                <>
                  <strong className="text-white">Katsastuspalvelu</strong> – viemme auton katsastukseen 65 €, uusintakatsastukseen 35 €.
                </>,
                <>
                  <strong className="text-white">Tarkastus ennen kauppaa</strong> – tarkastamme käytetyn auton kunnon, kun olet ostamassa autoa tai juuri ostanut sen.
                </>,
              ]}
            />
          </div>
          <div className="self-center">
            <div className="border-2 border-white/20 bg-ink-2 p-6 sm:p-8">
              <p className="flex items-center gap-3 text-lg font-bold italic text-white">
                <Route className="size-6 text-red-glow" aria-hidden="true" />
                Noutopalvelun hinnat
              </p>
              <PriceList rows={PICKUP_PRICES} tone="dark" className="mt-3" />
              <p className="mt-4 text-sm text-white/70">Sovi nouto samalla, kun varaat ajan.</p>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="border-2 border-white/20 p-5">
                <Car className="size-6 text-red-glow" aria-hidden="true" />
                <p className="price mt-3 text-3xl text-white">65 €</p>
                <p className="mt-1 text-sm text-white/75">katsastus, sis. käytön asemalla</p>
              </div>
              <div className="border-2 border-white/20 p-5">
                <ShieldCheck className="size-6 text-red-glow" aria-hidden="true" />
                <p className="price mt-3 text-3xl text-white">35 €</p>
                <p className="mt-1 text-sm text-white/75">uusintakatsastus</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Price transparency: the oil change table at a glance. */}
      <section aria-labelledby="hinnat" className="py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <SectionHeading
              id="hinnat"
              eyebrow="Hinnat näkyvillä"
              title="Öljynvaihto kiinteällä hinnalla"
              lead="Öljynvaihdon hinta määräytyy autosi vaatiman öljylaadun mukaan. Muut huollot ja korjaukset 60 €/h – kaikki hinnat sisältävät alv:n 25,5 %."
            />
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-4">
              <Cta to="/hinnasto" track={['home_prices', 'hinnasto']}>
                Koko hinnasto
              </Cta>
              <Cta to="/yhteystiedot?palvelu=huolto#lomake" variant="ghost" arrow={false} track={['home_prices', 'kysy_oljynvaihto']}>
                Kysy öljynvaihtoa
              </Cta>
            </div>
          </div>
          <div className="border-2 border-ink bg-white" data-reveal="">
            <table className="w-full text-left">
              <caption className="sr-only">Öljynvaihtohinnasto</caption>
              <thead>
                <tr className="border-b-2 border-ink bg-ink text-white">
                  <th scope="col" className="px-5 py-3 font-bold italic">
                    Öljylaatu
                  </th>
                  <th scope="col" className="px-5 py-3 text-right font-bold italic">
                    Öljynvaihto
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/12">
                {OIL_PRICES.map((o) => (
                  <tr key={o.oil}>
                    <th scope="row" className="px-5 py-3.5 font-semibold">
                      <span className="nowrap">{o.oil}</span>
                      <span className="block text-sm font-normal text-ink-soft">{o.extra}</span>
                    </th>
                    <td className="price px-5 py-3.5 text-right text-2xl text-red-deep">{o.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Reviews />

      {/* The company behind the work. */}
      <section aria-labelledby="meista" className="py-20 sm:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
          <div>
            <SectionHeading
              id="meista"
              eyebrow="Autokorjaamo Kyllönen"
              title="Paikallinen paja – tuotot urheilun tukemiseen"
              lead={
                <>
                  Fix & Drive on Vellun, Viljamin ja Maijun korjaamo Kontioniemessä. Teemme työt ammattitaidolla ja joustavasti, ja yrityksen tuottoja ohjataan urheilun tukemiseen.
                </>
              }
            />
            <Link to="/korjaamo" className="link mt-7 inline-flex items-center gap-2 text-lg">
              Tutustu korjaamoon
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
          </div>
          <div className="border-2 border-ink bg-white p-6 sm:p-8">
            <p className="text-lg font-bold italic text-ink">Tarjoukset ja rengasesitteet</p>
            <p className="mt-2 text-ink-soft">
              Julkaisemme ajankohtaiset tarjoukset ja rengashinnastot Facebookissa ja Instagramissa. Seuraa, niin näet uudet esitteet ensimmäisten joukossa.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <ExternalLink href={LINKS.facebook} className="btn btn-ghost">
                Facebook
              </ExternalLink>
              <ExternalLink href={LINKS.instagram} className="btn btn-ghost">
                Instagram
              </ExternalLink>
            </div>
          </div>
        </div>
      </section>

      <ClosingCta location="home" />
    </>
  )
}
