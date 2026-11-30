import type { Film } from '../content/films'

/** Typographic poster for titles without key art. */
export function PosterFallback({ film }: { film: Film }) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_30%,rgb(255_255_255/0.07),var(--color-ink-2)_70%)] p-8 text-center">
      <div aria-hidden className="absolute inset-3 border border-line" />
      <div aria-hidden className="absolute inset-5 border border-line-soft" />
      <p className="eyebrow !text-[0.62rem]">{film.year}</p>
      <span aria-hidden className="my-4 block h-px w-10 bg-gold" />
      <p className="text-gold-metal font-display text-[clamp(1.6rem,3vw,2.4rem)] leading-[0.95] font-bold tracking-[0.08em] uppercase">
        {film.title}
      </p>
      <span aria-hidden className="my-4 block h-px w-10 bg-gold" />
      <p className="font-display text-sm tracking-[0.2em] text-mist uppercase">{film.genre}</p>
    </div>
  )
}