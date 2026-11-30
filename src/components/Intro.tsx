import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { EASE } from '../design/tokens'
import { Monogram } from './Monogram'

const KEY = 'st-intro-seen'

function shouldPlay(): boolean {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return sessionStorage.getItem(KEY) !== '1'
  } catch {
    return true
  }
}

type Phase = 'in' | 'out' | 'done'

interface Props {
  /** Fired when the curtain starts opening (or immediately if skipped). */
  onReveal: () => void
}

/** Short cinematic curtain: monogram, gold line, then the frame splits open. */
export function Intro({ onReveal }: Props) {
  const [phase, setPhase] = useState<Phase>(() => (shouldPlay() ? 'in' : 'done'))

  useEffect(() => {
    if (phase === 'done') {
      onReveal()
      return
    }
    if (phase === 'in') {
      document.body.style.overflow = 'hidden'
      const t = window.setTimeout(() => setPhase('out'), 1700)
      return () => window.clearTimeout(t)
    }
    onReveal()
    const t = window.setTimeout(() => {
      document.body.style.overflow = ''
      try {
        sessionStorage.setItem(KEY, '1')
      } catch {
        /* storage unavailable — fine */
      }
      setPhase('done')
    }, 1100)
    return () => window.clearTimeout(t)
  }, [phase, onReveal])

  useEffect(
    () => () => {
      document.body.style.overflow = ''
    },
    [],
  )

  if (phase === 'done') return null
  const out = phase === 'out'

  return (
    <div aria-hidden className={`fixed inset-0 z-[100] ${out ? 'pointer-events-none' : ''}`}>
      <motion.div
        className="absolute inset-x-0 top-0 h-1/2 bg-ink"
        animate={{ y: out ? '-100%' : '0%' }}
        transition={{ duration: 1, ease: EASE.inOut, delay: out ? 0.25 : 0 }}
      />
      <motion.div
        className="absolute inset-x-0 bottom-0 h-1/2 bg-ink"
        animate={{ y: out ? '100%' : '0%' }}
        transition={{ duration: 1, ease: EASE.inOut, delay: out ? 0.25 : 0 }}
      />
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center gap-6"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: out ? 0 : 1, scale: out ? 1.04 : 1 }}
        transition={{ duration: out ? 0.35 : 0.9, ease: EASE.out }}
      >
        <Monogram className="text-7xl md:text-8xl" />
        <motion.span
          className="block h-px w-40 origin-center bg-gradient-to-r from-transparent via-gold to-transparent"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.1, ease: EASE.out, delay: 0.35 }}
        />
        <span className="eyebrow text-[0.7rem]">Writer · Director · Editor</span>
      </motion.div>
    </div>
  )
}
