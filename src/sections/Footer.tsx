import { Monogram } from '../components/Monogram'
import { PROFILES, SECTIONS, SITE } from '../content/site'

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink px-6 py-14 lg:px-[6%]">
      <div className="mx-auto flex max-w-[1320px] flex-col items-center gap-10 text-center lg:flex-row lg:justify-between lg:text-left">
        <a href="#home" className="flex items-center gap-5" aria-label="Back to top">
          <Monogram className="text-4xl" />
          <span aria-hidden className="h-9 w-px bg-line" />
          <span className="font-display text-lg tracking-[0.4em] text-ivory uppercase">{SITE.name}</span>
        </a>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="font-display text-sm tracking-[0.2em] text-mist uppercase transition-colors hover:text-gold-hi">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-6 font-display text-sm tracking-[0.2em] text-gold uppercase">
          <a href={PROFILES.wikipedia.url} target="_blank" rel="noopener noreferrer" className="hover:text-gold-hi">
            Wikipedia
          </a>
          <span aria-hidden className="h-4 w-px bg-line" />
          <a href={PROFILES.imdb.url} target="_blank" rel="noopener noreferrer" className="hover:text-gold-hi">
            IMDb
          </a>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-[1320px] border-t border-line-soft pt-8 text-center text-xs tracking-wider text-mist/80">
        © {SITE.year} {SITE.name}. All rights reserved.
      </p>
    </footer>
  )
}
