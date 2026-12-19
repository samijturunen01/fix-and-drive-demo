/**
 * Google reviews, quoted word for word in their original language (Finnish), with the true overall
 * rating, the review count and the date the listing was checked (Prompt §6 "Google reviews").
 * No review or rating structured data (Google does not allow self-serving review markup).
 */
import { Star } from 'lucide-react'
import { ExternalLink } from '../core/media/links'
import { GOOGLE, LINKS } from '../data/company'

function Stars({ n, className = 'size-4' }: { n: number; className?: string }) {
  return (
    <span className="flex gap-0.5" role="img" aria-label={`${n} / 5 tähteä`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={`${className} ${i <= n ? 'fill-red text-red' : 'text-ink/25'}`} aria-hidden="true" />
      ))}
    </span>
  )
}

export function Reviews({ limit, className = '' }: { limit?: number; className?: string }) {
  const reviews = limit ? GOOGLE.reviews.slice(0, limit) : GOOGLE.reviews
  return (
    <section aria-labelledby="arvostelut" className={`bg-paper-2 py-20 sm:py-28 ${className}`}>
      <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.5fr)] lg:gap-16">
        <div>
          <p className="tag">Asiakkaiden sanoin</p>
          <h2 id="arvostelut" className="mt-4 text-[clamp(1.9rem,4.4vw,3.4rem)] text-ink">
            Viisi arvostelua, viisi tähteä
          </h2>
          <div className="mt-8 flex items-end gap-4">
            <p className="price text-7xl leading-none text-ink">{GOOGLE.rating}</p>
            <div className="pb-1.5">
              <Stars n={5} className="size-5" />
              <p className="mt-1 text-sm text-ink-soft">
                Google-arvio, {GOOGLE.count} arvostelua
                <br />
                tarkistettu {GOOGLE.checked}
              </p>
            </div>
          </div>
          <p className="mt-6 max-w-md text-sm text-ink-soft">
            Arvostelut on poimittu sellaisinaan yrityksen Google-profiilista. Mukana ovat {limit ? 'poimintoja' : 'kaikki'} profiilin {GOOGLE.count} arvostelusta.
          </p>
          <p className="mt-4">
            <ExternalLink href={LINKS.googleReviews} className="link">
              Lue kaikki arvostelut Googlessa
            </ExternalLink>
          </p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {reviews.map((r, i) => (
            <li
              key={r.author}
              className={`relative flex flex-col border-2 border-ink bg-white p-6 sm:p-7 ${i === 0 ? 'sm:col-span-2' : ''}`}
              data-reveal=""
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Stars n={r.stars} />
                <span className="text-sm font-semibold text-ink-soft">Google-arvostelu</span>
              </div>
              <blockquote lang="fi" className={`mt-4 leading-relaxed text-ink ${i === 0 ? 'text-xl' : 'text-lg'}`}>
                <p>”{r.text}”</p>
              </blockquote>
              <p className="mt-auto pt-4 font-bold italic text-ink">
                {r.author} <span className="font-normal not-italic text-ink-soft">· {r.date}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
