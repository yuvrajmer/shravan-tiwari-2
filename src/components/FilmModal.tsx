import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent as ReactKeyboardEvent } from 'react'
import { ASSETS } from '../assets/registry'
import type { Film } from '../content/films'
import { EASE } from '../design/tokens'
import { useBodyLock } from '../hooks/useBodyLock'
import { Button } from './Button'
import { PosterFallback } from './PosterFallback'

interface Props {
  film: Film
  autoplay: boolean
  onClose: () => void
}

function Meta({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="eyebrow !text-[0.68rem] !tracking-[0.3em]">{label}</dt>
      <dd className="mt-1.5 text-[0.95rem] leading-relaxed text-ivory/90">{children}</dd>
    </div>
  )
}

export function FilmModal({ film, autoplay, onClose }: Props) {
  const [playing, setPlaying] = useState(autoplay && Boolean(film.trailerId))
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  useBodyLock(true)

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      previous?.focus?.()
    }
  }, [onClose])

  /* Keep keyboard focus inside the dialog. */
  const trapFocus = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'Tab' || !panelRef.current) return
    const nodes = panelRef.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),iframe')
    if (nodes.length === 0) return
    const first = nodes[0]
    const last = nodes[nodes.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  return (
    <motion.div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/88 p-3 backdrop-blur-md md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      onClick={onClose}
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${film.title} — details`}
        onKeyDown={trapFocus}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-full w-full max-w-5xl overflow-y-auto border border-line bg-ink-2 shadow-[0_40px_120px_rgb(0_0_0/0.7)]"
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.55, ease: EASE.out }}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 z-10 grid h-10 w-10 cursor-pointer place-items-center border border-line bg-ink/70 text-gold backdrop-blur transition-colors hover:bg-gold hover:text-ink"
        >
          <svg viewBox="0 0 14 14" className="h-3.5 w-3.5" stroke="currentColor" strokeWidth="1.2" aria-hidden>
            <path d="M1 1l12 12M13 1L1 13" />
          </svg>
        </button>

        {playing && film.trailerId ? (
          <div>
            <div className="aspect-video w-full bg-black">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${film.trailerId}?autoplay=1&rel=0&modestbranding=1`}
                title={`${film.title} — trailer`}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            </div>
            <div className="flex items-center justify-between gap-4 p-5">
              <p className="font-display text-2xl text-ivory">
                {film.title} <span className="text-gold">· Trailer</span>
              </p>
              <button
                type="button"
                onClick={() => setPlaying(false)}
                className="cursor-pointer font-display text-sm tracking-[0.25em] text-gold uppercase hover:text-gold-hi"
              >
                ← Details
              </button>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="relative aspect-[3/4] max-h-[70vh] w-full bg-ink md:max-h-none">
              {film.poster ? (
                <img src={ASSETS.posters[film.poster]} alt={`${film.title} poster`} className="h-full w-full object-cover" />
              ) : (
                <PosterFallback film={film} />
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-2/60 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-ink-2/70" />
            </div>

            <div className="flex flex-col justify-center gap-7 p-6 md:p-10">
              <div>
                <p className="eyebrow">
                  {film.year} · {film.kind === 'series' ? 'Series' : 'Feature Film'}
                </p>
                <h3 className="mt-3 font-display text-4xl leading-none font-medium text-ivory md:text-6xl">{film.title}</h3>
                <p className="mt-3 font-display text-xl text-gold-hi italic">{film.genre}</p>
              </div>

              <p className="text-base leading-relaxed text-mist">{film.synopsis}</p>

              {film.note && (
                <p className="border-l border-gold pl-4 font-display text-lg text-ivory italic">{film.note}</p>
              )}

              <dl className="grid gap-5 sm:grid-cols-2">
                <Meta label="Credits">{film.credits}</Meta>
                {film.starring && <Meta label="Starring">{film.starring}</Meta>}
                {film.platform && <Meta label="Watch on">{film.platform}</Meta>}
              </dl>

              {(film.trailerId || film.siteUrl) && (
                <div className="flex flex-wrap gap-4 pt-1">
                  {film.trailerId && (
                    <Button onClick={() => setPlaying(true)} arrow={false}>
                      ▶ Watch Trailer
                    </Button>
                  )}
                  {film.siteUrl && (
                    <Button href={film.siteUrl} external>
                      Official Site
                    </Button>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}
