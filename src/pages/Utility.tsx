import { PrivacyNotice, usePrivacyNotice } from '../core/privacy/PrivacyNotice'
import { Breadcrumbs } from '../core/routing/Breadcrumbs'
import { Roofline } from '../components/Roofline'
import { CallButton, Cta } from '../components/ui'
import { forms } from '../forms'

const allForms = Object.values(forms)

export function Privacy() {
  const notice = usePrivacyNotice(allForms)
  return (
    <>
      <div className="relative isolate overflow-hidden bg-ink text-white">
        <Roofline className="pointer-events-none absolute -right-20 -bottom-8 -z-10 w-[36rem] max-w-none text-red/25" strokeWidth={4} />
        <div className="container-x py-10 sm:py-14">
          <Breadcrumbs className="text-sm text-white/80" linkClassName="underline underline-offset-4 hover:text-white" />
          <h1 className="mt-4 text-[clamp(1.75rem,6vw,3.6rem)] text-white">{notice.title}</h1>
        </div>
      </div>
      <div className="container-x py-12 sm:py-16">
        <PrivacyNotice
          forms={allForms}
          className="max-w-3xl space-y-4 text-lg text-ink-soft"
          headingClassName="mt-10 text-[1.7rem] text-ink"
          listClassName="list-disc space-y-1 pl-6"
          linkClassName="link"
        />
      </div>
    </>
  )
}

export function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <Roofline className="pointer-events-none absolute -right-24 bottom-6 -z-10 w-[44rem] max-w-none text-red/30" strokeWidth={4} />
      <div className="container-x py-24 sm:py-36">
        <p className="tag">Virhe 404</p>
        <h1 className="mt-4 max-w-3xl text-[clamp(2.3rem,6vw,4.6rem)] text-white">Tämä tie päättyi nostimen alle</h1>
        <p className="mt-4 max-w-xl text-lg text-white/85">Hakemaasi sivua ei löytynyt. Ehkä etsit huoltoja, renkaita, hinnastoa tai yhteystietoja?</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Cta to="/">Etusivulle</Cta>
          <Cta to="/hinnasto" variant="ghost-light" arrow={false}>
            Hinnasto
          </Cta>
          <CallButton location="404" variant="ghost-light" />
        </div>
      </div>
    </section>
  )
}
