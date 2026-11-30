import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { ASSETS } from '../assets/registry'
import { PosterFallback } from '../components/PosterFallback'
import { SectionHeading } from '../components/SectionHeading'
import { FILMS } from '../content/films'
import type { Film, FilmKind } from '../content/films'
import { DUR, EASE, VIEWPORT } from '../design/tokens'

type Filter = 'all' | FilmKind

const TABS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'feature', label: 'Features' },
  { id: 'series', label: 'Series' },
]

const count = (f: Filter) => (f === 'all' ? FILMS.length : FILMS.filter((x) => x.kind === f).length)

function Card({ film, index, onOpen }: { film: Film; index: number; onOpen: (id: string) => void }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      transition={{ duration: DUR.base, ease: EASE.out, delay: (index % 4) * 0.06 }}
    >
      <button
        type="button"
        onClick={() => onOpen(film.id)}
        aria-label={`${film.title} (${film.year}) — view details`}
        className="group block w-full cursor-pointer text-left"
      >
        <div className="relative aspect-[3/4] overflow-hidden border border-line-soft bg-ink-2 transition-colors duration-500 group-hover:border-gold">
          {film.poster ? (
            <img
              src={ASSETS.posters[film.poster]}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <PosterFallback film={film} />
          )}

          {film.badge && (
            <span className="absolute top-3 left-3 max-w-[calc(100%-1.5rem)] bg-ink/85 px-2.5 py-1 font-display text-[0.62rem] leading-tight font-semibold tracking-[0.16em] text-gold-hi uppercase backdrop-blur">
              {film.badge}
            </span>
          )}

          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent px-4 pt-10 pb-4 font-display text-[0.7rem] font-semibold tracking-[0.25em] text-ivory uppercase opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            View details
          </span>
        </div>

        <p className="mt-4 font-display text-[1.35rem] leading-tight text-ivory transition-colors duration-300 group-hover:text-gold-hi">
          {film.title}
        </p>
        <p className="mt-1 text-[0.8rem] leading-snug text-mist">
          {film.year} · {film.genre}
        </p>
      </button>
    </motion.li>
  )
}

export function Filmography({ onOpenFilm }: { onOpenFilm: (id: string, autoplay?: boolean) => void }) {
  const [filter, setFilter] = useState<Filter>('all')
  const list = filter === 'all' ? FILMS : FILMS.filter((f) => f.kind === filter)

  return (
    <section id="filmography" className="relative border-t border-line-soft bg-ink-2 py-20 md:py-28">
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Filmography"
            title="Films & Series"
            intro="Horror, gangster cinema and crime noir — from Mumbai to the American South."
          />

          <div role="tablist" aria-label="Filter by format" className="flex gap-7 self-start md:self-auto">
            {TABS.map((t) => {
              const active = filter === t.id
              return (
                <button
                  key={t.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setFilter(t.id)}
                  className={`relative cursor-pointer pb-2 font-display text-lg transition-colors duration-300 ${
                    active ? 'text-gold-hi' : 'text-mist hover:text-ivory'
                  }`}
                >
                  {t.label} <span className="text-sm opacity-60">{count(t.id)}</span>
                  {active && (
                    <motion.span
                      layoutId="film-tab"
                      className="absolute inset-x-0 -bottom-px h-px bg-gold"
                      transition={{ duration: 0.4, ease: EASE.out }}
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          <AnimatePresence mode="popLayout">
            {list.map((film, i) => (
              <Card key={film.id} film={film} index={i} onOpen={onOpenFilm} />
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </section>
  )
}