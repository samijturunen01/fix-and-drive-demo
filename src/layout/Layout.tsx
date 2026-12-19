/**
 * Site layout: light sticky header with the authentic logo, main navigation (Etusivu first), the
 * phone CTA, an accessible mobile menu, a sticky call bar on phones, and the black footer with the
 * concept-demo notice.
 */
import { CalendarCheck, Mail, MapPin, Menu, Phone, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import { Main, SkipLink } from '../core/a11y/landmarks'
import { DemoNotice } from '../core/demo/DemoNotice'
import { ctaClick, EmailLink, ExternalLink, PhoneLink } from '../core/media/links'
import { PrivacyLink } from '../core/privacy/PrivacyNotice'
import { useMainNav } from '../core/routing/hooks'
import { HomeLink, NavItemLink } from '../core/routing/links'
import { useDisclosure } from '../core/routing/useDisclosure'
import { useStickyHeaderOffset } from '../core/routing/useStickyHeaderOffset'
import { asset, site } from '../core/runtime'
import { track } from '../core/analytics'
import { HoursList } from '../components/HoursList'
import { OpenStatusLine } from '../components/OpenStatus'
import { Roofline } from '../components/Roofline'
import { LINKS } from '../data/company'
import { useReveal } from './useReveal'

export const BOOK = '/yhteystiedot#lomake'

const desktopLink = ({ isActive }: { isActive: boolean }) =>
  `relative block px-2.5 py-2 text-[1.02rem] font-semibold italic transition-colors hover:text-red-deep after:absolute after:inset-x-2.5 after:-bottom-0.5 after:h-[4px] after:-skew-x-12 after:bg-red after:transition-transform after:duration-300 after:origin-left ${
    isActive ? 'text-ink after:scale-x-100' : 'text-ink/80 after:scale-x-0 hover:after:scale-x-100'
  }`

const mobileLink = ({ isActive }: { isActive: boolean }) =>
  `flex min-h-13 items-center justify-between gap-3 border-b border-white/10 py-3.5 text-[1.6rem] font-extrabold italic ${isActive ? 'text-red-glow' : 'text-white'}`

export function Layout() {
  const header = useRef<HTMLElement>(null)
  useStickyHeaderOffset(header)
  const nav = useMainNav()
  const menu = useDisclosure()
  const { pathname } = useLocation()
  useReveal(pathname)

  // Lock page scroll behind the open mobile menu.
  useEffect(() => {
    document.documentElement.style.overflow = menu.open ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [menu.open])

  return (
    <div className="flex min-h-screen flex-col bg-paper pb-[4.25rem] text-ink md:pb-0">
      <SkipLink className="skip-link font-semibold">Siirry sisältöön</SkipLink>
      <header ref={header} className="sticky top-0 z-40 border-b-[3px] border-ink bg-white">
        <div className="container-x flex h-[4.75rem] items-center justify-between gap-4">
          <HomeLink className="-ml-1 flex shrink-0 items-center p-1">
            <img src={asset('brand/logo.svg')} alt="" width="2108" height="764" className="h-[3.05rem] w-auto sm:h-[3.4rem]" />
          </HomeLink>
          <nav aria-label="Päävalikko" data-nav="main" className="hidden xl:block">
            <ul className="flex items-center gap-0.5">
              {nav.map((item) => (
                <li key={item.to}>
                  <NavItemLink item={item} className={desktopLink} />
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <PhoneLink phone={site.business.phone} location="header" className="btn btn-primary hidden min-h-11 px-4 md:inline-flex">
              <Phone className="size-[1.05em]" aria-hidden="true" />
              <span className="nowrap">{site.business.phone}</span>
            </PhoneLink>
            <button
              {...menu.buttonProps}
              className="inline-flex min-h-11 items-center gap-2 border-2 border-ink px-3.5 font-bold italic text-ink xl:hidden"
            >
              {menu.open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
              {menu.open ? 'Sulje' : 'Valikko'}
            </button>
          </div>
        </div>
        <nav
          {...menu.panelProps}
          aria-label="Mobiilivalikko"
          data-nav="mobile"
          className="absolute inset-x-0 top-full h-[calc(100svh-var(--header-offset))] overflow-y-auto overscroll-contain bg-ink text-white xl:hidden"
        >
          <div className="container-x flex min-h-full flex-col pt-3 pb-24">
            <ul>
              {nav.map((item) => (
                <li key={item.to}>
                  <NavItemLink item={item} className={mobileLink}>
                    {item.label}
                    <span className="h-2 w-6 -skew-x-12 bg-red" aria-hidden="true" />
                  </NavItemLink>
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <PhoneLink phone={site.business.phone} location="mobile_menu" className="btn btn-primary w-full">
                <Phone className="size-[1.05em]" aria-hidden="true" />
                <span>
                  Soita <span className="nowrap">{site.business.phone}</span>
                </span>
              </PhoneLink>
              <Link to={BOOK} className="btn btn-ghost-light w-full" onClick={ctaClick('mobile_menu', 'varaa_aika')}>
                Jätä ajanvarauspyyntö
              </Link>
            </div>
            <OpenStatusLine className="mt-6 font-semibold text-white" />
            <p className="mt-1 text-sm text-white/70">Arkisin klo 16⁠–⁠21, viikonloppuisin kellon ympäri</p>
          </div>
        </nav>
      </header>

      <Main className="flex-1">
        <Outlet />
      </Main>

      <Footer />

      {/* Phones: the two ways to book, always at hand (does not cover content: the page has bottom padding). */}
      <div data-call-bar="" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t-[3px] border-red bg-ink md:hidden">
        <PhoneLink phone={site.business.phone} location="call_bar" className="flex min-h-[3.75rem] items-center justify-center gap-2 font-bold italic text-white">
          <Phone className="size-5 text-red-glow" aria-hidden="true" />
          Soita
        </PhoneLink>
        <Link to={BOOK} onClick={ctaClick('call_bar', 'varaa_aika')} className="flex min-h-[3.75rem] items-center justify-center gap-2 bg-red font-bold italic text-white">
          <CalendarCheck className="size-5" aria-hidden="true" />
          Varaa aika
        </Link>
      </div>
    </div>
  )
}

function Footer() {
  const nav = useMainNav()
  const a = site.business.address
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <Roofline className="pointer-events-none absolute -right-24 -bottom-6 w-[46rem] max-w-none text-white/[0.06]" strokeWidth={3} />
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_0.8fr]">
        <div>
          <img src={asset('brand/logo.svg')} alt="Fix & Drive Autokorjaamo Kyllönen" width="2108" height="764" loading="lazy" className="h-16 w-auto" />
          <p className="mt-6 max-w-xs text-white/80">Huollot, korjaukset ja rengastyöt ammattitaidolla ja joustavasti – iltaisin ja viikonloppuisin Kontioniemessä.</p>
          <p className="mt-5 flex gap-4">
            <ExternalLink href={LINKS.facebook} className="inline-flex min-h-11 items-center gap-2 text-white/90 hover:text-red-glow">
              Facebook
            </ExternalLink>
            <ExternalLink href={LINKS.instagram} className="inline-flex min-h-11 items-center gap-2 text-white/90 hover:text-red-glow">
              Instagram
            </ExternalLink>
          </p>
        </div>
        <div>
          <h2 className="text-xl text-white">Ota yhteyttä</h2>
          <p className="mt-4 flex items-start gap-2.5">
            <Phone className="mt-1 size-4 shrink-0 text-red-glow" aria-hidden="true" />
            <PhoneLink phone={site.business.phone} location="footer" className="link-light nowrap font-semibold" />
          </p>
          <p className="mt-3 flex items-start gap-2.5">
            <Mail className="mt-1 size-4 shrink-0 text-red-glow" aria-hidden="true" />
            <EmailLink email={site.business.email} location="footer" className="link-light break-all">
              {site.business.email}
            </EmailLink>
          </p>
          <address className="mt-3 flex items-start gap-2.5 not-italic text-white/85">
            <MapPin className="mt-1 size-4 shrink-0 text-red-glow" aria-hidden="true" />
            <span>
              {a.street}
              <br />
              {a.postalCode} {a.city}
              <br />
              <ExternalLink href={LINKS.directions} className="link-light text-sm" onClick={() => track('directions_click', { location: 'footer' })}>
                Reittiohjeet
              </ExternalLink>
            </span>
          </address>
        </div>
        <div>
          <h2 className="text-xl text-white">Palvelemme</h2>
          <HoursList tone="dark" className="mt-2" note={false} compact />
        </div>
        <nav aria-label="Alavalikko">
          <h2 className="text-xl text-white">Sivut</h2>
          <ul className="mt-3 grid gap-1">
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="inline-flex min-h-9 items-center text-white/85 hover:text-red-glow hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="relative border-t border-white/12">
        <div className="container-x flex flex-col gap-3 py-6 text-sm text-white/75 lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {site.business.legalName} · Y-tunnus <span className="nowrap">{site.business.businessId}</span> ·{' '}
            <PrivacyLink className="underline underline-offset-4 hover:text-white" />
          </p>
          <DemoNotice className="text-white/75 [&_strong]:text-white">– ehdotus Fix & Driven uusiksi verkkosivuiksi, ei yrityksen virallinen sivusto.</DemoNotice>
        </div>
      </div>
    </footer>
  )
}
