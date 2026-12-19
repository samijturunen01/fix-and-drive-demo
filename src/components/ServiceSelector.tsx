/**
 * Service selector (home page): a tab-style list of the workshop's services. Click, tap or the
 * keyboard (arrows, Home, End) selects a service; a mouse hover previews it after a short intent
 * delay without selecting it, and the content returns to the selected service when the pointer
 * leaves the whole selector. All panels share one grid cell, so the area keeps the height of the
 * tallest panel and nothing below it moves.
 */
import { ArrowRight } from 'lucide-react'
import { useId, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Link } from 'react-router'
import { track } from '../core/analytics'
import { ctaClick } from '../core/media/links'
import type { ImageName } from '../core/media/ResponsiveImage'
import { SERVICES } from '../data/company'
import { CheckList, Photo } from './ui'

const INTENT_MS = 100

export function ServiceSelector() {
  const [selected, setSelected] = useState(0)
  const [preview, setPreview] = useState<number | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const tabs = useRef<Array<HTMLButtonElement | null>>([])
  const base = useId()
  const shown = preview ?? selected

  const select = (i: number, focus = false) => {
    window.clearTimeout(timer.current)
    setSelected(i)
    setPreview(null)
    track('service_interest', { service: SERVICES[i].id, location: 'home_selector' })
    if (focus) tabs.current[i]?.focus()
  }

  const onTabPointerEnter = (i: number) => (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setPreview(i === selected ? null : i), INTENT_MS)
  }

  const onLeaveSelector = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    window.clearTimeout(timer.current)
    setPreview(null)
  }

  const onKeyDown = (e: KeyboardEvent) => {
    const n = SERVICES.length
    const keys: Record<string, number> = {
      ArrowDown: (selected + 1) % n,
      ArrowRight: (selected + 1) % n,
      ArrowUp: (selected - 1 + n) % n,
      ArrowLeft: (selected - 1 + n) % n,
      Home: 0,
      End: n - 1,
    }
    if (e.key in keys) {
      e.preventDefault()
      select(keys[e.key], true)
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] lg:gap-10" onPointerLeave={onLeaveSelector} data-selector="services">
      <div role="tablist" aria-label="Palvelut" aria-orientation="vertical" className="grid grid-cols-2 gap-2 self-start sm:grid-cols-3 lg:grid-cols-1 lg:gap-1.5" onKeyDown={onKeyDown}>
        {SERVICES.map((s, i) => {
          const isSelected = i === selected
          const isPreview = preview === i && !isSelected
          return (
            <button
              key={s.id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`${base}-tab-${s.id}`}
              aria-selected={isSelected}
              aria-controls={`${base}-panel-${s.id}`}
              tabIndex={isSelected ? 0 : -1}
              data-service-tab={s.id}
              data-preview={isPreview ? '' : undefined}
              onClick={() => select(i)}
              onPointerEnter={onTabPointerEnter(i)}
              className={`group relative flex min-h-12 items-center gap-3 border-2 px-3.5 py-2.5 text-left text-[0.98rem] leading-snug font-bold italic transition-colors lg:min-h-14 lg:px-4 lg:text-[1.05rem] ${
                isSelected
                  ? 'border-ink bg-ink text-white'
                  : isPreview
                    ? 'border-red bg-white text-ink'
                    : 'border-ink/15 bg-white text-ink hover:border-ink/40'
              }`}
            >
              <span
                className={`hidden h-2.5 w-5 shrink-0 -skew-x-12 transition-colors lg:block ${isSelected ? 'bg-red' : isPreview ? 'bg-red/60' : 'bg-ink/15'}`}
                aria-hidden="true"
              />
              {s.tab}
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)]">
        {SERVICES.map((s, i) => {
          const visible = i === shown
          return (
            <div
              key={s.id}
              role="tabpanel"
              id={`${base}-panel-${s.id}`}
              aria-labelledby={`${base}-tab-${s.id}`}
              data-service-panel={s.id}
              inert={!visible}
              className={`[grid-area:1/1] grid border-2 border-ink bg-white md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] ${visible ? 'visible' : 'invisible'}`}
            >
              <Photo
                name={s.image as ImageName}
                alt={s.imageAlt}
                stock={s.stock}
                wipe={false}
                sizes="(min-width: 80rem) 30rem, (min-width: 64rem) 36vw, (min-width: 48rem) 48vw, calc(100vw - 2.5rem)"
                className="aspect-[16/10] md:aspect-auto md:min-h-full"
              />
              <div className="flex flex-col p-6 sm:p-8">
                <h3 className="text-[1.6rem] text-ink sm:text-[1.85rem]">{s.title}</h3>
                <p className="mt-3 text-ink-soft">{s.text}</p>
                <CheckList items={s.points} className="mt-5" />
                <div className="mt-auto pt-7">
                  {s.price && (
                    <p className="flex items-baseline gap-3 border-t-2 border-ink/10 pt-4">
                      <span className="text-sm font-semibold text-ink-soft">{s.price.label}</span>
                      <span className="price text-[1.9rem] text-red-deep">{s.price.value}</span>
                    </p>
                  )}
                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <Link to={`/yhteystiedot?palvelu=${s.id}#lomake`} className="btn btn-primary" onClick={ctaClick('home_selector', `kysy_${s.id}`)}>
                      Kysy aikaa
                      <ArrowRight className="arrow size-[1.1em]" aria-hidden="true" />
                    </Link>
                    <Link to={s.more} className="link">
                      Lue lisää<span className="sr-only">: {s.tab}</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
