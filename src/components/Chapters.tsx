import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { DUR, EASE } from '../design/tokens'

const CHAPTERS = [
  {
    num: 'I', years: '2013 — 2014', title: 'Crime Noir',
    line: 'The feature debut: black magic, real-life gangsters and the underworld.',
    facts: [['The Advocate', 'Debut · 2013'], ['The Last Don', 'Gangster · 2014']],
  },
  {
    num: 'II', years: '2019 — 2024', title: 'The Breakthrough',
    line: 'From a Netflix supernatural thriller to ZEE5 gangster drama.',
    facts: [['706', 'Netflix · Divya Dutta'], ['Kamathipura', 'Hotstar · Prime Video'], ['Aazam', 'Jimmy Shergill · 10M+ views'], ['Murshid', 'ZEE5 · Kay Kay Menon']],
  },
  {
    num: 'III', years: '2025 — 2027', title: 'Hollywood Slate',
    line: 'American indie horror with Georgia-based SRHP Films.',
    facts: [['Holy Ghost', '39 countries'], ['Holy Father', 'Best Director · Eric Roberts'], ['Grace', '2026'], ['Sundown Town', 'Michael Paré · 2027']],
  },
] as const

/** Interactive chapters replacing the "Journey" + "Slate" paragraphs. */
export function Chapters() {
  const [i, setI] = useState(1)
  const c = CHAPTERS[i]
  return (
    <div className="relative overflow-hidden border border-line bg-ink-2/70 p-6 md:p-12">
      <AnimatePresence mode="wait">
        <motion.span
          key={c.num}
          aria-hidden
          className="text-gold-metal pointer-events-none absolute -top-6 right-4 font-display text-[11rem] leading-none font-semibold opacity-[0.1] md:text-[18rem]"
          initial={{ opacity: 0, x: 40 }} animate={{ opacity: 0.1, x: 0 }} exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.5, ease: EASE.out }}
        >
          {c.num}
        </motion.span>
      </AnimatePresence>

      <div role="tablist" aria-label="Career chapters" className="relative flex flex-wrap gap-2">
        {CHAPTERS.map((x, n) => (
          <button
            key={x.num} role="tab" type="button" aria-selected={n === i} onClick={() => setI(n)}
            className={`cursor-pointer border px-5 py-2.5 font-display text-[0.78rem] font-semibold tracking-[0.25em] uppercase transition-colors duration-300 ${
              n === i ? 'border-gold bg-gold text-ink' : 'border-line text-mist hover:text-gold-hi'
            }`}
          >
            Chapter {x.num}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={c.num} className="relative mt-10"
          initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
          transition={{ duration: DUR.fast + 0.1, ease: EASE.out }}
        >
          <p className="eyebrow">{c.years}</p>
          <h3 className="mt-3 font-display text-4xl font-medium text-ivory md:text-6xl">{c.title}</h3>
          <p className="mt-4 max-w-xl font-display text-xl text-mist italic md:text-2xl">{c.line}</p>
          <ul className="mt-9 grid gap-3 sm:grid-cols-2">
            {c.facts.map(([t, d], n) => (
              <motion.li
                key={t} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + n * 0.08, duration: 0.5, ease: EASE.out }}
                className="flex items-center gap-4 border border-line-soft bg-ink/60 px-5 py-4"
              >
                <span aria-hidden className="h-2 w-2 shrink-0 rotate-45 bg-gold" />
                <span>
                  <span className="block font-display text-xl text-gold-hi">{t}</span>
                  <span className="text-sm text-mist">{d}</span>
                </span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}