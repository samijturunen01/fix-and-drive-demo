/**
 * Scroll reveals: [data-reveal] blocks rise in, [data-wipe] photo frames are uncovered by a slanted
 * red wipe. Positions come only from IntersectionObserver entries (no layout reads at start-up).
 * Elements already on screen when the page opens are shown at once; reduced motion shows everything.
 */
import { useEffect } from 'react'
import { prefersReducedMotion } from '../core/motion/reduced-motion'

export function useReveal(key: string) {
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>('[data-reveal], [data-wipe]')]
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [key])
}
