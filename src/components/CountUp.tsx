import { animate, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { EASE } from '../design/tokens'

interface Props {
  to: number
  suffix?: string
  /** Render the number as-is (e.g. a year) without grouping */
  plain?: boolean
}

export function CountUp({ to, suffix = '', plain }: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -60px 0px' })
  const reduce = useReducedMotion()
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, {
      duration: reduce ? 0 : 1.8,
      ease: EASE.out,
      onUpdate: (v) => setN(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, reduce, to])

  const shown = plain ? String(n) : n.toLocaleString('en-US')
  return (
    <span ref={ref} aria-label={`${to}${suffix}`}>
      <span aria-hidden>
        {shown}
        {suffix}
      </span>
    </span>
  )
}
