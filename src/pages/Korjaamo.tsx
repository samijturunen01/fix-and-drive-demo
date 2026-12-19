import { Flag, MapPin, Moon, Wrench } from 'lucide-react'
import { MapCard } from '../components/MapCard'
import { Reviews } from '../components/Reviews'
import { Roofline } from '../components/Roofline'
import { ClosingCta } from '../components/sections'
import { Band, CallButton, Cta, Photo, SectionHeading } from '../components/ui'
import { site } from '../core/runtime'
import { BOOK } from '../layout/Layout'

const FACTS = [
  { icon: Moon, title: 'Iltaisin ja viikonloppuisin', text: 'Arkisin klo 16⁠–⁠21, lauantaisin ja sunnuntaisin kellon ympäri.' },
  { icon: Wrench, title: 'Korjaamo- ja rengastyöt', text: 'Huollot, korjaukset, vianhaku, renkaat ja asennukset samasta pajasta.' },
  { icon: MapPin, title: 'Kontioniemessä', text: 'Hirviseläntie 6. Nouto Kontiolahdelta, Lehmosta ja Joensuusta.' },
  { icon: Flag, title: 'Tuotot urheilulle', text: 'Yrityksen tuottoja ohjataan urheilun tukemiseen.' },
] as const

export function Korjaamo() {
  return (
    <>
      <Band
        eyebrow="Korjaamo"
        title="Paikallinen iltakorjaamo Kontioniemessä"
        lead="Fix & Drive Autokorjaamo Kyllönen – autokorjaamo- ja rengaspalvelut ammattitaidolla ja joustavasti."
        actions={
          <>
            <CallButton location="band_korjaamo" />
            <Cta to={BOOK} variant="ghost-light" track={['band_korjaamo', 'varaa_aika']}>
              Varaa aika
            </Cta>
          </>
        }
      />

      <section aria-labelledby="tarina" className="py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
          <Photo
            name="korjaamo-nostin"
            alt="Vellu työskentelee nostimella olevan auton alla Fix & Driven korjaamossa. Seinillä työkalutaulut, edessä punaiset nostinpylväät."
            sizes="(min-width: 80rem) 36rem, (min-width: 64rem) 46vw, calc(100vw - 2.5rem)"
            className="aspect-[4/5] border-2 border-ink lg:sticky lg:top-28 lg:self-start"
            imgClassName="size-full object-cover object-[50%_45%]"
          />
          <div>
            <SectionHeading
              id="tarina"
              eyebrow="Teitä auttamassa"
              title="Vellu, Viljami ja Maiju"
              lead="Fix & Drive on paikallinen autokorjaamo Kontioniemessä. Toimintamme ajoittuu iltoihin ja viikonloppuihin, joten palvelemme silloin, kun sinäkin pääset töistä."
            />
            <div className="mt-6 space-y-4 text-lg text-ink-soft">
              <p>
                Korjaamo aloitti syksyllä 2024. Teemme määräaikaishuollot valmistajan ohjeiden mukaan, jakopää- ja moottorityöt, jarru- ja alustaremontit, vikakoodien luvun sekä
                rengastyöt. Myymme myös renkaat alle asennettuna ja asennamme lisävalot ja lämmityslaitteet.
              </p>
              <p>
                Moottoriurheilu on lähellä sydäntä: yrityksen tuottoja ohjataan urheilun tukemiseen. Maaliskuussa 2026 kalustoa oli esillä Kontiolahden ampumahiihtostadionilla
                yhdessä Joensuun Urheiluautoilijoiden ja Legends Cars Finlandin kanssa.
              </p>
              <p className="font-semibold text-ink">Tervetuloa asioimaan paikalliseen autokorjaamoon!</p>
            </div>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {FACTS.map(({ icon: Icon, title, text }) => (
                <li key={title} className="border-2 border-ink bg-white p-5" data-reveal="">
                  <Icon className="size-6 text-red" aria-hidden="true" />
                  <h3 className="mt-3 text-lg text-ink">{title}</h3>
                  <p className="mt-1 text-ink-soft">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Reviews />

      <section aria-labelledby="sijainti" className="relative isolate overflow-hidden py-20 sm:py-28">
        <Roofline className="pointer-events-none absolute -top-6 -right-32 -z-10 w-[48rem] max-w-none text-ink/[0.05]" strokeWidth={3} />
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.2fr)] lg:items-center lg:gap-16">
          <div>
            <SectionHeading
              id="sijainti"
              eyebrow="Sijainti"
              title="Hirviseläntie 6, Kontioniemi"
              lead="Korjaamo sijaitsee Kontioniemessä Kontiolahdella. Jos auton tuominen ei sovi, haemme sen Kontiolahdelta 10 €, Lehmosta 15 € tai Joensuusta 20 €."
            />
            <dl className="mt-8 grid gap-2 text-ink-soft">
              <div className="flex gap-2">
                <dt className="font-semibold text-ink">Yritys:</dt>
                <dd>{site.business.legalName}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="font-semibold text-ink">Y-tunnus:</dt>
                <dd>{site.business.businessId}</dd>
              </div>
            </dl>
          </div>
          <MapCard />
        </div>
      </section>

      <ClosingCta location="korjaamo" />
    </>
  )
}
