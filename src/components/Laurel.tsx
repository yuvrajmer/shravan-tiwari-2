import { motion } from 'framer-motion'
import { DUR, EASE } from '../design/tokens'

interface Props {
  side: 'left' | 'right'
  className?: string
  /** Seconds before the draw-in starts */
  delay?: number
  active?: boolean
}

/* Cubic bezier stem; leaves are placed along it, alternating either side. */
const P = [
  [34, 112],
  [4, 92],
  [4, 42],
  [40, 6],
] as const

function bez(t: number) {
  const u = 1 - t
  const x = u * u * u * P[0][0] + 3 * u * u * t * P[1][0] + 3 * u * t * t * P[2][0] + t * t * t * P[3][0]
  const y = u * u * u * P[0][1] + 3 * u * u * t * P[1][1] + 3 * u * t * t * P[2][1] + t * t * t * P[3][1]
  const dx =
    3 * u * u * (P[1][0] - P[0][0]) + 6 * u * t * (P[2][0] - P[1][0]) + 3 * t * t * (P[3][0] - P[2][0])
  const dy =
    3 * u * u * (P[1][1] - P[0][1]) + 6 * u * t * (P[2][1] - P[1][1]) + 3 * t * t * (P[3][1] - P[2][1])
  return { x, y, angle: (Math.atan2(dy, dx) * 180) / Math.PI }
}

const LEAVES = Array.from({ length: 10 }, (_, i) => {
  const t = 0.08 + (i / 9) * 0.86
  const { x, y, angle } = bez(t)
  const size = 1 - i * 0.045
  return [
    { x, y, rot: angle - 52, size, key: `${i}a` },
    { x, y, rot: angle + 52, size: size * 0.85, key: `${i}b` },
  ]
}).flat()

/** Gold laurel branch, drawn in. Mirrors for the right-hand side. */
export function Laurel({ side, className = '', delay = 0, active = true }: Props) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 60 120"
      className={`${side === 'right' ? '-scale-x-100' : ''} ${className}`}
      fill="none"
    >
      <motion.path
        d={`M${P[0][0]} ${P[0][1]} C${P[1][0]} ${P[1][1]} ${P[2][0]} ${P[2][1]} ${P[3][0]} ${P[3][1]}`}
        stroke="var(--color-gold)"
        strokeWidth="1.1"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: active ? 1 : 0 }}
        transition={{ duration: DUR.slow, ease: EASE.out, delay }}
      />
      {LEAVES.map((l, i) => (
        <motion.ellipse
          key={l.key}
          cx={l.x}
          cy={l.y}
          rx={7.2 * l.size}
          ry={2.5 * l.size}
          fill="var(--color-gold)"
          style={{ transformBox: 'fill-box', transformOrigin: '0% 50%', rotate: l.rot }}
          initial={{ opacity: 0, scale: 0 }}
          animate={active ? { opacity: 0.92, scale: 1 } : { opacity: 0, scale: 0 }}
          transition={{ duration: 0.6, ease: EASE.out, delay: delay + 0.2 + i * 0.045 }}
        />
      ))}
    </svg>
  )
}
