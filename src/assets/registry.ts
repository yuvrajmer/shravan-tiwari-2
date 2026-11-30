/**
 * Centralised asset registry — every image used by the site is imported
 * here once and referenced by key everywhere else.
 */
import poster706 from './img/706.webp'
import posterAazam from './img/aazam.webp'
import posterCocaine from './img/cocaine.webp'
import posterHolyFather from './img/holy-father.webp'
import posterHolyGhost from './img/holy-ghost.webp'
import posterKamathipura from './img/kamathipura.webp'
import posterMurshid from './img/murshid.webp'
import posterTwoZeroOneFour from './img/two-zero-one-four.webp'
import portraitFull from './img/portrait-full.webp'
import portraitHero from './img/portrait-hero.webp'

export const ASSETS = {
  portrait: {
    hero: portraitHero,
    full: portraitFull,
  },
  posters: {
    'holy-father': posterHolyFather,
    'holy-ghost': posterHolyGhost,
    murshid: posterMurshid,
    aazam: posterAazam,
    kamathipura: posterKamathipura,
    cocaine: posterCocaine,
    'two-zero-one-four': posterTwoZeroOneFour,
    '706': poster706,
  },
} as const

export type PosterKey = keyof typeof ASSETS.posters
