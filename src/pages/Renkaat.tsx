import { BrandRow, ClosingCta } from '../components/sections'
import { Band, CallButton, CheckList, Cta, FaqList, Photo, PriceList, SectionHeading } from '../components/ui'
import { ExternalLink } from '../core/media/links'
import { LINKS, RIM_PRICES, TYRE_PRICES, VAT_NOTE } from '../data/company'
import { TYRE_FAQ } from '../data/faq'

const ASK = '/yhteystiedot?palvelu=renkaat#lomake'

export function Renkaat() {
  return (
    <>
      <Band
        image="band-renkaat"
        phoneImage="band-renkaat-phone"
        alt="Mekaanikko kiristää auton pyöränpultteja renkaanvaihdossa (kuvituskuva)."
        focus={{ desktop: '50% 88%', phone: '40% 60%' }}
        eyebrow="Renkaat"
        title="Renkaat ja rengastyöt"
        lead="Renkaanvaihto 30 € ja uudet renkaat alle asennettuna – myös arki-iltaisin ja viikonloppuisin."
        actions={
          <>
            <CallButton location="band_renkaat" />
            <Cta to={ASK} variant="ghost-light" track={['band_renkaat', 'kysy_renkaat']}>
              Kysy rengastarjous
            </Cta>
          </>
        }
      />

      <section aria-labelledby="rengastyot" className="py-20 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)] lg:gap-16">
          <div>
            <SectionHeading
              id="rengastyot"
              eyebrow="Rengastyöt"
              title="Renkaanvaihto, vannetyöt ja tasapainotus"
              lead="Vaihdamme kauden renkaat alle, asennamme renkaat vanteille ja tasapainotamme ne. Hinnat näet tästä jo etukäteen."
            />
            <div className="mt-10 grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="text-xl text-ink">Renkaanvaihto</h3>
                <PriceList rows={TYRE_PRICES} className="mt-2" />
              </div>
              <div>
                <h3 className="text-xl text-ink">Vanteelle asennus ja tasapainotus</h3>
                <PriceList rows={RIM_PRICES} className="mt-2" />
              </div>
            </div>
            <p className="mt-5 text-sm text-ink-soft">{VAT_NOTE}</p>
          </div>
          <Photo
            name="rengas-kylki"
            alt="Fix & Driven myymän rengassarjan kylki, koko 235/60 ZR18."
            sizes="(min-width: 80rem) 26rem, (min-width: 64rem) 32vw, calc(100vw - 2.5rem)"
            className="aspect-[3/4] self-start border-2 border-ink lg:mt-4"
          />
        </div>
      </section>

      <section aria-labelledby="rengasmyynti" className="bg-paper-2 py-20 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <SectionHeading
              id="rengasmyynti"
              eyebrow="Rengasmyynti"
              title="Uudet renkaat alle asennettuna"
              lead="Myymme kesä- ja talvirenkaat alle asennettuna. Laaja rengasvalikoima myös esitteiden ulkopuolelta – kysy tarjous omaan kokoosi."
            />
            <CheckList
              className="mt-7"
              items={['Nasta-, kitka- ja kesärenkaat', 'Renkaat alle asennettuina, valmiina ajoon', 'Paljon eri kokoja ja merkkejä']}
            />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Cta to={ASK} track={['renkaat', 'kysy_tarjous']}>
                Kysy rengastarjous
              </Cta>
              <CallButton location="renkaat_myynti" variant="ghost" />
            </div>
          </div>
          <div className="self-center border-2 border-ink bg-white p-6 sm:p-9">
            <p className="font-bold italic text-ink">Myymme muun muassa</p>
            <BrandRow className="mt-6" />
            <p className="mt-8 text-ink-soft">
              Ajankohtaiset rengasesitteet ja hinnat julkaisemme Facebookissa ja Instagramissa. Hinnat voimassa niin kauan kuin tavaraa riittää.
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

      <section aria-labelledby="ukk" className="py-20 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-16">
          <SectionHeading id="ukk" eyebrow="Kysyttyä" title="Renkaista kysyttyä" />
          <FaqList items={TYRE_FAQ} />
        </div>
      </section>

      <ClosingCta
        location="renkaat"
        title="Kun talvi yllättää – hyvät renkaat eivät"
        text="Kerro auton rengaskoko ja toive, niin teemme tarjouksen renkaista alle asennettuna. Renkaanvaihdon ehdit hoitaa illalla tai viikonloppuna."
        formTo={ASK}
      />
    </>
  )
}
