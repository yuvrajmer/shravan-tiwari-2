import { motion } from 'framer-motion'
import { DUR, EASE, VIEWPORT } from '../design/tokens'

const I = (d: string) => (
  <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
)

const PILLARS = [
  { n: 'Writes', t: 'Every script, from first line', i: I('M10 38l4-12L34 6l8 8-20 20-12 4zM30 10l8 8M14 26l8 8') },
  { n: 'Directs', t: 'On location, never spectacle', i: I('M6 16h36v24H6zM6 16l6-8h8l-6 8M20 16l6-8h8l-6 8M34 16l6-8') },
  { n: 'Edits', t: 'Final cut stays in his hands', i: I('M8 12a5 5 0 1 0 0 .1M8 36a5 5 0 1 0 0 .1M12 15l30 20M12 33L42 13') },
  { n: 'Shoots', t: 'Cinematographer on Hollywood features', i: I('M6 14h26v20H6zM32 20l10-6v20l-10-6M14 8a4 4 0 1 0 .1 0M26 8a4 4 0 1 0 .1 0') },
  { n: 'Publishes', t: 'Screenplays adapted into books', i: I('M10 6h26a2 2 0 0 1 2 2v34H12a2 2 0 0 1-2-2zM10 40a2 2 0 0 1 2-2h26M18 16h14M18 23h14') },
] as const

/** Five-pillar visual replacing the long "Craft" paragraph. */
export function Craft() {
  return (
    <ul className="mt-12 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-5">
      {PILLARS.map((p, i) => (
        <motion.li
          key={p.n}
          className="group relative overflow-hidden bg-ink px-4 py-7 text-center transition-colors duration-500 hover:bg-ink-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: DUR.base, ease: EASE.out, delay: i * 0.08 }}
        >
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
          <span className="mx-auto block w-fit text-gold transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110">{p.i}</span>
          <p className="mt-4 font-display text-xl font-medium text-gold-hi">{p.n}</p>
          <p className="mt-1.5 text-[0.78rem] leading-snug text-mist">{p.t}</p>
        </motion.li>
      ))}
    </ul>
  )
}