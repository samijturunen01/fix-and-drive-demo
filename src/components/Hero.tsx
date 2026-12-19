/**
 * Home hero – text over a full-bleed photo of the workshop itself: Vellu under a car between the two
 * red lifts (fixdrive.fi photo, enlarged 2×, plate area blurred). Ink scrim from the text side
 * (left on desktop, bottom on phones).
 *
 * Signature moment "Iltavuoro alkaa" (html.intro only, ≈1.5 s): the workshop's fluorescent tubes
 * flicker on – the hall goes from dark to lit – and the roofline of the logo car draws itself in red
 * above the heading. Decorative layers only; the H1, the text and the CTAs are in place from the
 * first paint and never move.
 */
import { Star } from 'lucide-react'
import { useEffect } from 'react'
import { fallbackSrcFor, imageEntry, srcSetFor } from '../core/media/ResponsiveImage'
import { endIntro, hasIntro } from '../core/intro'
import { GOOGLE, HOURLY_RATE, PEOPLE } from '../data/company'
import { BOOK } from '../layout/Layout'
import { OpenStatusLine } from './OpenStatus'
import { Roofline } from './Roofline'
import { CallButton, Cta } from './ui'

function HeroPicture() {
  const desktop = imageEntry('hero')!
  return (
    <picture className="absolute inset-x-0 top-0 h-[58%] md:inset-0 md:h-auto">
      {/* Phones: a portrait crop of the same photo in the top part of the hero, drawn wider than the screen. */}
      <source media="(max-width: 47.99rem)" type="image/webp" srcSet={srcSetFor('hero-phone')} sizes="100vw" />
      <source type="image/webp" srcSet={srcSetFor('hero')} sizes="100vw" />
      <img
        src={fallbackSrcFor('hero')}
        alt="Vellu korjaa nostimella olevan auton alustaa Fix & Driven korjaamossa kahden punaisen nostimen välissä."
        width={desktop.width}
        height={desktop.height}
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        className="size-full object-cover object-[50%_42%] md:object-[50%_58%]"
      />
    </picture>
  )
}

export function Hero() {
  useEffect(() => {
    if (!hasIntro()) return
    const t = window.setTimeout(endIntro, 1500)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-ink text-white" data-hero="">
      <HeroPicture />
      {/* Signature moment: the hall is dark until the tubes flicker on (decorative). */}
      <div className="hero-lights pointer-events-none absolute inset-x-0 top-0 h-[58%] md:inset-0 md:h-auto" aria-hidden="true" />
      {/* Scrim: logo-black from the text side. */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgb(35_31_32)_0%,rgb(35_31_32)_44%,rgb(35_31_32/0.78)_52%,rgb(35_31_32/0.25)_66%,rgb(35_31_32/0.1)_100%)] md:bg-[linear-gradient(to_right,rgb(35_31_32/0.94)_0%,rgb(35_31_32/0.86)_30%,rgb(35_31_32/0.35)_54%,rgb(35_31_32/0)_72%)]"
        aria-hidden="true"
      />
      <div className="container-x relative grid min-h-[calc(100svh-var(--header-offset)-4.25rem)] content-end pt-24 pb-5 md:min-h-[min(calc(100svh-var(--header-offset)),54rem)] md:content-center md:py-10">
        <div className="max-w-[41rem]">
          <Roofline className="hero-roofline mb-2 h-auto w-[7.5rem] text-red sm:w-[11rem] md:mb-3 md:w-[13rem]" strokeWidth={4} />
          <p className="tag">Autokorjaamo · Kontioniemi</p>
          <h1 id="hero-title" className="mt-4 text-[clamp(1.95rem,min(5.2vw,8.2svh),4.6rem)] text-white">
            Huollot ja korjaukset ammattitaidolla <span className="nowrap text-red-glow">{HOURLY_RATE}</span>
          </h1>
          <p className="mt-4 max-w-[36rem] text-[1.05rem] leading-relaxed text-white/90 sm:text-xl">
            Autokorjaamo- ja rengaspalvelut joustavasti iltaisin ja viikonloppuisin.{' '}
            <span className="hidden sm:inline">Teitä auttamassa {PEOPLE}.</span>
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap">
            <CallButton location="hero" />
            <Cta to={BOOK} variant="ghost-light" track={['hero', 'varaa_aika']}>
              Jätä ajanvarauspyyntö
            </Cta>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[0.98rem] sm:mt-6">
            <OpenStatusLine className="font-semibold text-white" />
            <p className="hidden items-center gap-1.5 text-white/90 sm:flex">
              <Star className="size-4 fill-red-glow text-red-glow" aria-hidden="true" />
              <span>
                <strong className="text-white">{GOOGLE.rating}</strong> Googlessa ({GOOGLE.count} arvostelua)
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
