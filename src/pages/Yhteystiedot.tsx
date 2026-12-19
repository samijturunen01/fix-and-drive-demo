import { Mail, Phone } from 'lucide-react'
import { ContactForm } from '../components/ContactForm'
import { HoursList } from '../components/HoursList'
import { MapCard } from '../components/MapCard'
import { OpenStatusLine } from '../components/OpenStatus'
import { Roofline } from '../components/Roofline'
import { FaqList, PriceList, SectionHeading } from '../components/ui'
import { Breadcrumbs } from '../core/routing/Breadcrumbs'
import { EmailLink, ExternalLink, PhoneLink } from '../core/media/links'
import { site } from '../core/runtime'
import { LINKS, PICKUP_PRICES } from '../data/company'
import { WORKSHOP_FAQ } from '../data/faq'

export function Yhteystiedot() {
  const a = site.business.address
  return (
    <>
      {/* Compact page header (utility page: the form comes first). */}
      <div className="relative isolate overflow-hidden bg-ink text-white">
        <Roofline className="pointer-events-none absolute -right-20 -bottom-8 -z-10 w-[40rem] max-w-none text-red/30" strokeWidth={4} />
        <div className="container-x py-10 sm:py-14">
          <Breadcrumbs className="text-sm text-white/80" linkClassName="underline underline-offset-4 hover:text-white" />
          <h1 className="mt-4 text-[clamp(2rem,5.6vw,4rem)] text-white">Yhteystiedot ja ajanvaraus</h1>
          <p className="mt-3 max-w-2xl text-lg text-white/85 sm:text-xl">
            Soita <PhoneLink phone={site.business.phone} location="contact_header" className="link-light nowrap font-bold" /> tai jätä pyyntö alla – sovitaan aika illalle tai viikonlopulle.
          </p>
          <OpenStatusLine className="mt-4 font-semibold text-white" />
        </div>
      </div>

      <section id="lomake" aria-labelledby="lomake-otsikko" className="scroll-mt-24 py-14 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.9fr)] lg:gap-14">
          <div className="border-2 border-ink bg-white p-6 sm:p-9">
            <h2 id="lomake-otsikko" className="text-[clamp(1.7rem,3.6vw,2.5rem)] text-ink">
              Ajanvaraus- ja tarjouspyyntö
            </h2>
            <p className="mt-2 mb-7 text-ink-soft">Kerro, mitä autolle pitää tehdä. Kysy samalla hinta-arvio tai sovi nouto.</p>
            <ContactForm />
          </div>
          <aside aria-label="Muut yhteystavat" className="grid content-start gap-5">
            <div className="bg-ink p-6 text-white sm:p-7">
              <p className="flex items-center gap-2 text-sm font-semibold tracking-wide text-white/75 uppercase">
                <Phone className="size-4 text-red-glow" aria-hidden="true" />
                Puhelin
              </p>
              <PhoneLink phone={site.business.phone} location="contact_card" className="price mt-1 block text-[2rem] text-white hover:text-red-glow" />
              <p className="mt-1 text-sm text-white/75">Soita tai laita tekstiviesti.</p>
            </div>
            <div className="border-2 border-ink bg-white p-6 sm:p-7">
              <p className="flex items-center gap-2 text-sm font-semibold tracking-wide text-ink-soft uppercase">
                <Mail className="size-4 text-red" aria-hidden="true" />
                Sähköposti
              </p>
              <EmailLink email={site.business.email} location="contact_card" className="link mt-1 block text-lg break-all" />
              <div className="mt-5 flex flex-wrap gap-3 border-t-2 border-ink/10 pt-5">
                <ExternalLink href={LINKS.facebook} className="btn btn-ghost min-h-11 px-4">
                  Facebook
                </ExternalLink>
                <ExternalLink href={LINKS.instagram} className="btn btn-ghost min-h-11 px-4">
                  Instagram
                </ExternalLink>
              </div>
            </div>
            <div className="border-2 border-ink bg-white p-6 sm:p-7">
              <h2 className="text-xl text-ink">Palvelemme</h2>
              <HoursList className="mt-1" />
            </div>
          </aside>
        </div>
      </section>

      <section aria-labelledby="kartta" className="bg-paper-2 py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.3fr)] lg:items-start lg:gap-16">
          <div>
            <SectionHeading id="kartta" eyebrow="Korjaamo" title="Näin löydät perille" />
            <address className="mt-6 text-lg not-italic text-ink">
              <strong>Fix & Drive Autokorjaamo Kyllönen</strong>
              <br />
              {a.street}
              <br />
              {a.postalCode} {a.city}
            </address>
            <h3 className="mt-8 text-xl text-ink">Noutopalvelu</h3>
            <PriceList rows={PICKUP_PRICES} className="mt-1 max-w-sm" />
            <dl className="mt-8 grid gap-1 text-sm text-ink-soft">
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

      <section aria-labelledby="ukk" className="py-16 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-16">
          <SectionHeading id="ukk" eyebrow="Kysyttyä" title="Ennen kuin soitat" />
          <FaqList items={WORKSHOP_FAQ} />
        </div>
      </section>
    </>
  )
}
