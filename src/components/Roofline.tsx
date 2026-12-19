/**
 * The brand motif: the roofline of the car in the Fix & Drive logo – bumper, hood, mirror,
 * windscreen, roof and boot – traced from the logo's own silhouette (public/brand/logo.svg).
 * Used as a drawn line (hero moment, dividers) and as a filled edge (subpage bands).
 */
export const ROOFLINE_D =
  'M0 228.6 L10.7 176.2 L21.4 168.1 L32 163.7 L53.4 156.6 L74.7 150.4 L96.1 144.1 L117.4 139.7 L138.8 135.2 L160.1 130.8 L181.5 127.2 L202.8 123.7 L224.2 121 L245.6 118.3 L256.2 104.1 L266.9 91.6 L277.6 89 L288.3 89 L298.9 90.7 L309.6 89.9 L320.3 81.9 L331 73.8 L341.6 66.7 L352.3 58.7 L363 51.6 L373.7 44.5 L384.3 37.4 L395 31.1 L405.7 24.9 L416.4 20.5 L427 16.9 L437.7 14.2 L448.4 12.5 L469.8 8.9 L491.1 6.2 L512.5 4.4 L533.8 2.7 L555.2 1.8 L576.5 0.9 L597.9 0 L619.2 0.9 L640.6 1.8 L661.9 2.7 L683.3 3.6 L704.6 5.3 L726 8 L747.3 10.7 L768.7 15.1 L790 19.6 L811.4 25.8 L822.1 29.4 L832.7 34.7 L843.4 42.7 L854.1 50.7 L864.8 58.7 L875.4 69.4 L886.1 79.2 L896.8 89.9 L907.5 101.4 L918.1 112.1 L928.8 123.7 L939.5 133.5 L960.9 138.8 L982.2 143.2 L992.9 150.4 L1000 160.1'

/** The roofline as a stroked line (decorative). pathLength 1 lets CSS draw it with a dash offset. */
export function Roofline({ className = '', strokeWidth = 4 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="-4 -4 1008 238" className={className} aria-hidden="true" focusable="false" fill="none" preserveAspectRatio="xMidYMid meet">
      <path d={ROOFLINE_D} pathLength={1} stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

/**
 * Static band edge: a thin strip of the next section's colour with the logo car's silhouette rising
 * from it near the right edge – as if the car were cut out of the band. Never animated.
 */
export function RooflineEdge({ className = '' }: { className?: string }) {
  return (
    <div className={`relative h-12 sm:h-20 ${className}`} aria-hidden="true">
      <div className="absolute inset-x-0 bottom-0 h-1.5 bg-current" />
      <svg viewBox="0 0 1000 236" className="absolute right-[7%] bottom-0 aspect-[1000/236] h-full w-auto" focusable="false" preserveAspectRatio="xMidYMax meet">
        <path d={`${ROOFLINE_D} L1000 236 L0 236 Z`} fill="currentColor" />
      </svg>
    </div>
  )
}
