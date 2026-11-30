import { MARQUEE } from '../content/site'

/** Slow genre ticker between hero and about. */
export function Marquee() {
  const row = [...MARQUEE, ...MARQUEE]
  return (
    <div aria-hidden className="relative overflow-hidden border-y border-line-soft bg-ink-2 py-5">
      <div className="flex w-max animate-marquee items-center whitespace-nowrap">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center">
            {row.map((word, i) => (
              <span key={`${dup}-${i}`} className="flex items-center">
                <span className="px-8 font-display text-2xl tracking-[0.3em] text-transparent uppercase [-webkit-text-stroke:1px_var(--color-gold-lo)] md:text-4xl">
                  {word}
                </span>
                <span className="text-xs text-gold">◆</span>
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink-2 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink-2 to-transparent" />
    </div>
  )
}
