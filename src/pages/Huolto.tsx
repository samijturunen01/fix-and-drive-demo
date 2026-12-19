import { Link } from 'react-router'
import { ClosingCta } from '../components/sections'
import { Band, CallButton, CheckList, Cta, FaqList, Photo, PriceList, SectionHeading } from '../components/ui'
import type { ImageName } from '../core/media/ResponsiveImage'
import { ctaClick } from '../core/media/links'
import { LIGHTS_OFFER, OIL_PRICES, PICKUP_PRICES, VAT_NOTE } from '../data/company'
import { WORKSHOP_FAQ } from '../data/faq'
import { BOOK } from '../layout/Layout'

interface Block {
  id: string
  service: string
  eyebrow: string
  title: string
  text: string
  points: string[]
  price: { label: string; value: string; note?: string }
  image: ImageName
  alt: string
}

const BLOCKS: Block[] = [
  {
    id: 'jarrut',
    service: 'jarrut',
    eyebrow: 'Jarrut',
    title: 'Jarruremontit',
    text: 'Kirskuvat, vetävät tai tärisevät jarrut kannattaa tarkastaa heti. Vaihdamme kuluneet jarrulevyt ja -palat ja korjaamme jumittavat satulat, jotta auto pysähtyy niin kuin pitää.',
    points: ['Jarrulevyjen ja -palojen vaihto', 'Jarrusatuloiden korjaus ja vaihto', 'Jarrujen tarkastus esimerkiksi ennen katsastusta'],
    price: { label: 'Työ', value: '60 €/h' },
    image: 'svc-jarrut',
    alt: 'Mekaanikko käsittelee auton jarrulevyä.',
  },
  {
    id: 'jakopaa',
    service: 'jakopaa',
    eyebrow: 'Moottori',
    title: 'Jakopäähuollot ja moottorin korjaukset',
    text: 'Jakohihnan tai -ketjun vaihto valmistajan määräämin välein suojaa moottoria kalliilta vaurioilta. Teemme jakopäähuollot ja muut moottorin korjaustyöt omassa hallissamme.',
    points: ['Jakohihnan ja -ketjun vaihdot', 'Moottorin korjaustyöt', 'Vesipumput ja apulaitehihnat jakopäähuollon yhteydessä'],
    price: { label: 'Työ', value: '60 €/h' },
    image: 'svc-jakohihna',
    alt: 'Lähikuva auton moottorin jakohihnasta ja hihnapyörästä.',
  },
  {
    id: 'alusta',
    service: 'alusta',
    eyebrow: 'Alusta',
    title: 'Alusta-, iskunvaimennin- ja jousitustyöt',
    text: 'Kolina töyssyissä, vetäminen sivulle tai epätasainen rengaskuluma kertovat usein alustan kulumisesta. Tarkastamme alustan nostimella ja vaihdamme kuluneet osat.',
    points: ['Iskunvaimentimet ja jouset', 'Tukivarret, nivelet ja puslat', 'Alustan tarkastus'],
    price: { label: 'Työ', value: '60 €/h' },
    image: 'svc-alusta',
    alt: 'Mekaanikko tarkastaa nostimella olevan auton pyöränripustusta.',
  },
  {
    id: 'vikakoodit',
    service: 'vikakoodit',
    eyebrow: 'Vianhaku ja tarkastukset',
    title: 'Vikakoodien luku, tarkastukset ja katsastuspalvelu',
    text: 'Kun vikavalo syttyy, luemme vikakoodit ja kerromme, mitä ne tarkoittavat. Tarkastamme auton erityisesti silloin, kun olet ostamassa autoa tai juuri ostanut sen. Halutessasi viemme auton myös katsastukseen.',
    points: ['Vikakoodien luku ja analyysi 20 €', 'Ajoneuvon tarkastus ennen kauppaa tai sen jälkeen', 'Katsastus 65 €, uusintakatsastus 35 € (sis. käytön asemalla)'],
    price: { label: 'Vikakoodien luku', value: '20 €' },
    image: 'svc-diagnostiikka',
    alt: 'Diagnostiikkalaite auton sisällä, ruudulla vikakoodien lukuohjelma.',
  },
  {
    id: 'varusteet',
    service: 'varusteet',
    eyebrow: 'Varusteet ja talvi',
    title: 'Lisävalot, lämmityslaitteet ja akut',
    text: 'Pimeälle tielle lisää näkyvyyttä ja pakkasaamuihin lämmin auto ja varma käynnistys. Asennamme tieliikennehyväksytyt lisävalot ja lämmityslaitteet sekä tarkastamme ja vaihdamme akut.',
    points: ['Lisävalojen asennus', 'Lämmityslaitteiden asennukset', 'Akkujen tarkastukset ja vaihdot'],
    price: { label: LIGHTS_OFFER.label, value: LIGHTS_OFFER.price, note: LIGHTS_OFFER.detail },
    image: 'svc-valot',
    alt: 'Auton ajovalot valaisevat lumista metsätietä pimeällä.',
  },
]

export function Huolto() {
  return (
    <>
      <Band
        image="band-huolto"
        phoneImage="band-huolto-phone"
        alt="Moottoriöljyä kaadetaan auton moottoriin huollon yhteydessä (kuvituskuva)."
        focus={{ desktop: '62% 40%', phone: '55% 40%' }}
        eyebrow="Huolto ja korjaus"
        title="Huolto, korjaus ja vianhaku"
        lead="Määräaikaishuollot, öljynvaihdot ja korjaukset ammattitaidolla 60 €/h – iltaisin ja viikonloppuisin."
        actions={
          <>
            <CallButton location="band_huolto" />
            <Cta to="/yhteystiedot?palvelu=huolto#lomake" variant="ghost-light" track={['band_huolto', 'varaa_aika']}>
              Varaa aika
            </Cta>
          </>
        }
      />

      {/* Huolto & öljynvaihto: the most common job, with its fixed prices. */}
      <section id="huolto" aria-labelledby="huolto-otsikko" className="scroll-mt-24 py-20 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <SectionHeading
              id="huolto-otsikko"
              eyebrow="Huolto"
              title="Määräaikaishuolto ja öljynvaihto"
              lead="Huollamme auton valmistajan ohjeiden mukaan ja vaihdamme öljyt kaikkiin automerkkeihin. Öljynvaihdolle on kiinteä hinta öljylaadun mukaan."
            />
            <CheckList className="mt-7" items={['Määräaikaishuollot valmistajan ohjeiden mukaan', 'Öljynvaihdot kaikkiin automerkkeihin', 'Akkujen tarkastukset ja vaihdot']} />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/yhteystiedot?palvelu=huolto#lomake" className="btn btn-primary" onClick={ctaClick('huolto', 'kysy_huolto')}>
                Kysy huoltoaikaa
              </Link>
            </div>
          </div>
          <div className="border-2 border-ink bg-white">
            <table className="w-full text-left">
              <caption className="border-b-2 border-ink bg-ink px-5 py-3 text-left font-bold text-white italic">Öljynvaihtohinnasto</caption>
              <tbody className="divide-y divide-ink/12">
                {OIL_PRICES.map((o) => (
                  <tr key={o.oil}>
                    <th scope="row" className="px-5 py-3.5 align-top font-semibold">
                      <span className="nowrap">{o.oil}</span>
                      <span className="block text-sm font-normal text-ink-soft">{o.extra}</span>
                    </th>
                    <td className="price px-5 py-3.5 text-right align-top text-2xl text-red-deep">{o.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="border-t-2 border-ink/10 px-5 py-3 text-sm text-ink-soft">
              {VAT_NOTE} Öljylaatujen hyväksynnät: <Link to="/hinnasto#oljynvaihto" className="link">hinnasto</Link>.
            </p>
          </div>
        </div>
      </section>

      {BLOCKS.map((b, i) => (
        <section key={b.id} id={b.id} aria-labelledby={`${b.id}-otsikko`} className={`scroll-mt-24 py-16 sm:py-20 ${i % 2 === 0 ? 'bg-paper-2' : ''}`}>
          <div className={`container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
            <Photo
              name={b.image}
              alt={b.alt}
              stock
              sizes="(min-width: 80rem) 37rem, (min-width: 64rem) 46vw, calc(100vw - 2.5rem)"
              className={`aspect-[3/2] border-2 border-ink ${i % 2 === 1 ? 'lg:order-2' : ''}`}
            />
            <div>
              <p className="tag">{b.eyebrow}</p>
              <h2 id={`${b.id}-otsikko`} className="mt-4 text-[clamp(1.8rem,3.8vw,2.9rem)] text-ink">
                {b.title}
              </h2>
              <p className="mt-4 text-lg text-ink-soft">{b.text}</p>
              <CheckList className="mt-6" items={b.points} />
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <p className="flex items-baseline gap-3">
                  <span className="text-sm font-semibold text-ink-soft">{b.price.label}</span>
                  <span className="price text-3xl text-red-deep">{b.price.value}</span>
                </p>
                <Cta to={`/yhteystiedot?palvelu=${b.service}#lomake`} track={['huolto', `kysy_${b.service}`]}>
                  Kysy aikaa
                </Cta>
              </div>
              {b.price.note && <p className="mt-3 text-sm text-ink-soft">{b.price.note}</p>}
            </div>
          </div>
        </section>
      ))}

      <section id="nouto" aria-labelledby="nouto-otsikko" className="scroll-mt-24 py-20 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <SectionHeading
              id="nouto-otsikko"
              eyebrow="Näin varaat ajan"
              title="Kolme askelta korjaamolle"
            />
            <ol className="mt-8 grid gap-5">
              {[
                ['Soita tai laita viesti', 'Kerro, mitä autolle pitää tehdä. Voit myös jättää ajanvarauspyynnön lomakkeella.'],
                ['Sovitaan aika', 'Arki-iltana klo 16⁠–⁠21 tai viikonloppuna – silloin kun sinulle sopii.'],
                ['Tuo auto tai tilaa nouto', 'Haemme auton tarvittaessa Kontiolahdelta, Lehmosta tai Joensuusta.'],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-5">
                  <span className="price flex size-12 shrink-0 items-center justify-center bg-ink text-2xl text-white" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-xl text-ink">{t}</h3>
                    <p className="mt-1 text-ink-soft">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <CallButton location="huolto_steps" />
              <Cta to={BOOK} variant="ghost" track={['huolto_steps', 'varaa_aika']}>
                Jätä ajanvarauspyyntö
              </Cta>
            </div>
          </div>
          <div className="self-start border-2 border-ink bg-white p-6 sm:p-8">
            <h3 className="text-2xl text-ink">Noutopalvelu</h3>
            <p className="mt-2 text-ink-soft">Haemme auton korjaamolle – sovi nouto samalla, kun varaat ajan.</p>
            <PriceList rows={PICKUP_PRICES} className="mt-3" />
          </div>
        </div>
      </section>

      <section aria-labelledby="ukk" className="bg-paper-2 py-20 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-16">
          <SectionHeading id="ukk" eyebrow="Kysyttyä" title="Usein kysytyt kysymykset" />
          <FaqList items={WORKSHOP_FAQ} />
        </div>
      </section>

      <ClosingCta location="huolto" />
    </>
  )
}
