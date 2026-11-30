import { motion } from 'framer-motion'
import { ASSETS } from '../assets/registry'
import { FILMS } from '../content/films'
import { DUR, EASE, VIEWPORT } from '../design/tokens'
import { PosterFallback } from './PosterFallback'

const holes =
  'h-3 bg-[repeating-linear-gradient(90deg,transparent_0_10px,rgb(212_162_76/0.35)_10px_22px,transparent_22px_34px)]'

/** Scrollable 35mm film strip of every title, oldest to newest. */
export function FilmStrip() {
  const list = [...FILMS].sort((a, b) => a.year - b.year)
  return (
    <div className="relative border-y border-line bg-ink-3 py-3">
      <div className={holes} aria-hidden />
      <ol className="flex snap-x gap-3 overflow-x-auto px-6 py-5">
        {list.map((f, i) => (
          <motion.li
            key={f.id} className="group w-40 shrink-0 snap-start md:w-48"
            initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={VIEWPORT}
            transition={{ duration: DUR.base, ease: EASE.out, delay: Math.min(i, 6) * 0.06 }}
          >
            <div className="relative aspect-[3/4] overflow-hidden border border-line-soft">
              <div className="h-full w-full grayscale-[0.85] sepia-[0.3] transition-[filter,transform] duration-700 group-hover:scale-105 group-hover:grayscale-0 group-hover:sepia-0">
                {f.poster ? <img src={ASSETS.posters[f.poster]} alt="" loading="lazy" className="h-full w-full object-cover" /> : <PosterFallback film={f} />}
              </div>
            </div>
            <p className="mt-3 font-display text-3xl text-gold-hi">{f.year}</p>
            <p className="font-display text-lg leading-tight text-ivory/90">{f.title}</p>
          </motion.li>
        ))}
      </ol>
      <div className={holes} aria-hidden />
    </div>
  )
}