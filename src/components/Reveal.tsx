import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { VIEWPORT, fadeUp } from '../design/tokens'

interface Props {
  children: ReactNode
  delay?: number
  className?: string
}

/** Fade + rise when scrolled into view. */
export function Reveal({ children, delay = 0, className }: Props) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      custom={delay}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
    >
      {children}
    </motion.div>
  )
}
