import { avatar } from '@/lib/avatar'
import { art, panorama } from '@/lib/scene'
import type { Art } from '@/content/types'

/* Sky seen on each page: the day goes by from Tunis (home) to Paris (contact). */
const crops = {
  tunis: { box: '-440 190 1000 270', sun: 720 },
  sea: { box: '330 190 900 270', sun: 880 },
  paris: { box: '600 190 1000 270', sun: 1290 },
} as const

export function Strip({ crop }: { crop: keyof typeof crops }) {
  return (
    <svg className="strip" viewBox={crops[crop].box} preserveAspectRatio="xMaxYMax slice" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: panorama(false, crops[crop].sun) }} />
  )
}

/** On a computer, Rayen waves from the quay where the bridge reaches Paris. On a smaller screen he stands next to his name. */
export function Panorama({ label }: { label: string }) {
  return <svg className="pano-svg" viewBox="0 44 1440 402" role="img" aria-label={label} dangerouslySetInnerHTML={{ __html: `${panorama(true, 1010)}<g class="walker" transform="translate(858 -62.500) scale(0.2560)">${avatar('bridge')}</g>` }} />
}

export function Picture({ name }: { name: Art }) {
  return <svg className="picture" viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" dangerouslySetInnerHTML={{ __html: art[name] }} />
}
