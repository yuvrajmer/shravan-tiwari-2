import type { Variants } from 'framer-motion'

/**
 * Motion tokens — single source of truth for easing, timing and the
 * shared reveal variants. Colour/type tokens live in styles/index.css.
 */
type Bezier = [number, number, number, number]

export const EASE: Record<'out' | 'inOut', Bezier> = {
  out: [0.16, 1, 0.3, 1],
  inOut: [0.76, 0, 0.24, 1],
}

export const DUR = { fast: 0.35, base: 0.8, slow: 1.2 } as const

/** Bottom-only inset: a symmetric inset would exclude zero-width elements near the side gutters on mobile. */
export const VIEWPORT = { once: true, margin: '0px 0px -80px 0px' } as const

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: DUR.base, ease: EASE.out, delay },
  }),
}

export const fade: Variants = {
  hidden: { opacity: 0 },
  show: (delay: number = 0) => ({
    opacity: 1,
    transition: { duration: DUR.base, ease: EASE.out, delay },
  }),
}

export const stagger = (gap = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren } },
})
