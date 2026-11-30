import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { EASE } from '../design/tokens'

interface Props {
  text: string
  active: boolean
  delay?: number
  className?: string
}

const letter: Variants = {
  hidden: { y: '115%' },
  show: ({ i, delay }: { i: number; delay: number }) => ({
    y: '0%',
    transition: { duration: 1, ease: EASE.out, delay: delay + i * 0.055 },
  }),
}

/** Per-letter masked rise — used for the hero name. */
export function SplitText({ text, active, delay = 0, className }: Props) {
  return (
    <span className={className} aria-hidden>
      {Array.from(text).map((ch, i) => (
        <span key={`${ch}-${i}`} className="-mb-[0.1em] inline-block overflow-hidden pb-[0.1em] align-bottom">
          <motion.span
            className="inline-block"
            variants={letter}
            custom={{ i, delay }}
            initial="hidden"
            animate={active ? 'show' : 'hidden'}
          >
            {ch === ' ' ? ' ' : ch}
          </motion.span>
        </span>
      ))}
    </span>
  )
}
