import { motion, useReducedMotion } from 'framer-motion'
import { ASSETS } from '../assets/registry'
import { Laurel } from '../components/Laurel'
import { SplitText } from '../components/SplitText'
import { WikiGlobe } from '../components/WikiGlobe'
import { Wordmark } from '../components/Wordmark'
import { AWARD, HERO, KNOWN_FOR, PROFILES, SITE } from '../content/site'
import { DUR, EASE, fadeUp, stagger } from '../design/tokens'

interface Props {
  ready: boolean
  onOpenFilm: (id: string, autoplay?: boolean) => void
}

/**
 * Layout system
 * ─────────────
 * On desktop (lg+) the hero is a scaled copy of the approved 1456×820 reference:
 * every size is written in `--u` units, where 1u = 1/100 of the stage width and
 * the stage is capped by the viewport height (min(1vw, 1.7756svh)). The whole
 * composition therefore fits one screen at any desktop size, and the portrait,
 * type and bottom bar keep the exact proportions of the design.
 * Below lg the same pieces simply stack.
 */

/** Studio light falling diagonally from the top-left onto the face, like a window shaft on a black set. */
function LightShaft({ reduce }: { reduce: boolean | null }) {
  const common = { mixBlendMode: 'screen' as const, transformOrigin: 'top center' }
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {/* wide soft wash */}
      <div
        className="absolute top-[-2rem] left-[8%] h-[20rem] w-[14rem] lg:top-[calc(var(--u)*-6)] lg:left-[calc(var(--u)*36)] lg:h-[calc(var(--u)*44)] lg:w-[calc(var(--u)*20)]"
        style={{
          ...common,
          transform: 'rotate(-19deg)',
          background: 'linear-gradient(180deg, rgb(214 170 104 / 0.2), rgb(214 170 104 / 0.06) 60%, transparent 90%)',
          filter: 'blur(2.6rem)',
        }}
      />
      {/* main streak */}
      <motion.div
        className="absolute top-[-2rem] left-[18%] h-[18rem] w-[5rem] lg:top-[calc(var(--u)*-5)] lg:left-[calc(var(--u)*41.5)] lg:h-[calc(var(--u)*38)] lg:w-[calc(var(--u)*6.2)]"
        style={{
          ...common,
          rotate: -19,
          background:
            'linear-gradient(180deg, rgb(240 200 134 / 0.5) 0%, rgb(226 182 112 / 0.38) 38%, rgb(212 162 76 / 0.1) 72%, transparent 94%)',
          filter: 'blur(1.1rem)',
        }}
        initial={{ opacity: 0 }}
        animate={reduce ? { opacity: 0.9 } : { opacity: [0.78, 1, 0.78] }}
        transition={{ duration: 9, repeat: reduce ? 0 : Infinity, ease: 'easeInOut' }}
      />
      {/* secondary, narrower band */}
      <div
        className="absolute top-[-2rem] left-[30%] h-[14rem] w-[3rem] lg:top-[calc(var(--u)*-5)] lg:left-[calc(var(--u)*48.5)] lg:h-[calc(var(--u)*30)] lg:w-[calc(var(--u)*3.6)]"
        style={{
          ...common,
          transform: 'rotate(-19deg)',
          background: 'linear-gradient(180deg, rgb(236 196 128 / 0.34), rgb(212 162 76 / 0.08) 64%, transparent 92%)',
          filter: 'blur(0.9rem)',
        }}
      />
    </div>
  )
}

function Divider({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`hidden w-px bg-gradient-to-b from-transparent via-gold/70 to-transparent lg:block lg:h-[calc(var(--u)*4.4)] ${className}`}
    />
  )
}

export function Hero({ ready, onOpenFilm }: Props) {
  const reduce = useReducedMotion()
  const state = ready ? 'show' : 'hidden'

  return (
    <section
      id="home"
      className="relative isolate flex flex-col overflow-hidden bg-black [--u:min(3.4vw,0.9rem)] lg:h-svh lg:min-h-[34rem] lg:[--u:min(1vw,1.7756svh)]"
    >
      {/* ambient warmth behind the head + falloff to pure black */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background:
            'radial-gradient(ellipse 46% 52% at 68% 34%, rgb(92 70 44 / 0.34), transparent 70%), radial-gradient(ellipse 80% 60% at 50% 110%, rgb(20 14 8 / 0.7), transparent 70%)',
        }}
      />

      {/* ── stage: portrait + copy ─────────────────────────────── */}
      <div className="relative lg:min-h-0 lg:flex-1 lg:overflow-hidden">
        <div className="relative mx-auto pt-16 lg:h-full lg:w-[calc(var(--u)*100)] lg:pt-0">
          <LightShaft reduce={reduce} />

          {/* portrait */}
          <motion.div
            aria-hidden
            className="pointer-events-none relative mx-auto w-[94%] max-w-[34rem] lg:absolute lg:bottom-[calc(var(--u)*-4.3)] lg:left-[calc(var(--u)*43.65)] lg:mx-0 lg:h-[calc(var(--u)*39.1)] lg:w-[calc(var(--u)*43.1)] lg:max-w-none"
            style={{ mixBlendMode: 'screen' }}
            initial={{ opacity: 0, scale: 1.03, filter: 'blur(10px)' }}
            animate={ready ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : {}}
            transition={{ duration: 1.6, ease: EASE.out, delay: 0.15 }}
          >
            <img
              src={ASSETS.portrait.hero}
              alt=""
              width={990}
              height={900}
              fetchPriority="high"
              className="h-full w-full object-contain [mask-image:linear-gradient(to_bottom,black_66%,transparent_100%)] lg:[mask-image:linear-gradient(to_bottom,black_70%,transparent_92%)]"
            />
          </motion.div>

          {/* copy */}
          <motion.div
            className="relative z-10 -mt-[16%] px-6 pb-10 sm:px-10 lg:absolute lg:top-[calc(50%+2.2rem+var(--u)*1.4)] lg:left-[calc(var(--u)*10.3)] lg:mt-0 lg:-translate-y-1/2 lg:p-0"
            variants={stagger(0.12, 0.15)}
            initial="hidden"
            animate={state}
          >
            <motion.p
              variants={fadeUp}
              className="font-display text-[length:0.75rem] font-medium tracking-[0.3em] text-ivory/85 uppercase lg:text-[length:calc(var(--u)*1.05)]"
            >
              {HERO.eyebrow}
            </motion.p>

            <h1
              aria-label={SITE.name}
              className="mt-3 font-display text-[length:min(15vw,4.8rem)] leading-[0.88] font-medium tracking-[0.02em] text-ivory uppercase lg:mt-[calc(var(--u)*0.9)] lg:text-[length:calc(var(--u)*5.65)]"
            >
              <SplitText text="Shravan" active={ready} delay={0.35} className="block" />
              <SplitText text="Tiwari" active={ready} delay={0.65} className="block" />
            </h1>

            <motion.p
              variants={fadeUp}
              className="mt-4 flex flex-wrap items-center gap-x-3 font-display text-[length:0.8rem] font-semibold tracking-[0.26em] text-gold uppercase lg:mt-[calc(var(--u)*1.35)] lg:gap-x-[calc(var(--u)*1.6)] lg:text-[length:calc(var(--u)*1.1)] lg:tracking-[0.28em]"
            >
              {SITE.roles.map((r, i) => (
                <span key={r} className="flex items-center gap-3 lg:gap-[calc(var(--u)*1.6)]">
                  {i > 0 && <span aria-hidden>•</span>}
                  {r}
                </span>
              ))}
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-5 max-w-[26ch] font-display text-[length:1.4rem] leading-[1.32] font-normal text-ivory/95 italic lg:mt-[calc(var(--u)*1.2)] lg:max-w-[calc(var(--u)*25)] lg:text-[length:calc(var(--u)*1.75)]"
            >
              {HERO.tagline}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-6 lg:mt-[calc(var(--u)*1.6)]">
              <a
                href="#filmography"
                className="group relative isolate inline-flex items-center justify-between gap-5 overflow-hidden border border-gold px-6 py-3.5 font-display text-[length:0.72rem] font-semibold tracking-[0.22em] whitespace-nowrap text-gold uppercase transition-colors duration-500 before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:bg-gold before:transition-transform before:duration-500 before:ease-out before:content-[''] hover:text-ink hover:before:scale-x-100 lg:h-[calc(var(--u)*2.75)] lg:w-[calc(var(--u)*20.5)] lg:px-[calc(var(--u)*1.7)] lg:py-0 lg:text-[length:calc(var(--u)*0.9)]"
              >
                Explore Filmography
                <svg
                  aria-hidden
                  viewBox="0 0 24 12"
                  className="h-3 w-6 shrink-0 transition-transform duration-500 group-hover:translate-x-1.5 lg:h-[calc(var(--u)*0.9)] lg:w-[calc(var(--u)*1.7)]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                >
                  <path d="M0 6h22M17 1l5 5-5 5" />
                </svg>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* ── bottom bar: known for + award + profiles ───────────── */}
      <div className="relative z-10 pt-2 pb-8 lg:flex lg:h-[calc(var(--u)*20.3)] lg:flex-col lg:pt-0 lg:pb-0">
        {/* known for */}
        <div className="flex items-center gap-5 px-6 lg:h-[calc(var(--u)*2.4)] lg:gap-[calc(var(--u)*2.4)] lg:px-[4.6%]">
          <motion.span
            aria-hidden
            className="h-px flex-1 origin-right bg-gradient-to-l from-gold/80 to-gold/0"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: ready ? 1 : 0 }}
            transition={{ duration: 1.4, ease: EASE.out, delay: 1 }}
          />
          <motion.h2
            className="font-display text-[length:0.78rem] font-semibold tracking-[0.5em] text-gold uppercase lg:text-[length:calc(var(--u)*1.1)]"
            variants={fadeUp}
            custom={1.1}
            initial="hidden"
            animate={state}
          >
            Known For
          </motion.h2>
          <motion.span
            aria-hidden
            className="h-px flex-1 origin-left bg-gradient-to-r from-gold/80 to-gold/0"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: ready ? 1 : 0 }}
            transition={{ duration: 1.4, ease: EASE.out, delay: 1 }}
          />
        </div>

        <ul className="mx-auto mt-2 grid w-full max-w-[34rem] grid-cols-2 gap-y-1 px-6 lg:mt-0 lg:h-[calc(var(--u)*4.5)] lg:w-[calc(var(--u)*81)] lg:max-w-none lg:grid-cols-4 lg:gap-y-0 lg:px-0">
          {KNOWN_FOR.map((k, i) => (
            <motion.li
              key={k.filmId}
              className="relative flex lg:before:absolute lg:before:top-1/2 lg:before:left-0 lg:before:h-[calc(var(--u)*3.6)] lg:before:w-px lg:before:-translate-y-1/2 lg:before:bg-gradient-to-b lg:before:from-transparent lg:before:via-gold/70 lg:before:to-transparent lg:before:content-[''] lg:first:before:hidden"
              variants={fadeUp}
              custom={1.25 + i * 0.12}
              initial="hidden"
              animate={state}
            >
              <button
                type="button"
                onClick={() => onOpenFilm(k.filmId)}
                aria-label={`${k.lines.join(' ')} — view details`}
                className="group flex w-full cursor-pointer items-center justify-center py-3 transition-transform duration-500 hover:-translate-y-0.5 lg:py-0"
              >
                <Wordmark lines={k.lines} tone={k.tone} swoosh={k.swoosh} cross={k.cross} />
              </button>
            </motion.li>
          ))}
        </ul>

        <motion.span
          aria-hidden
          className="mx-[4.6%] mt-3 block h-px origin-center bg-gradient-to-r from-gold/0 via-gold/65 to-gold/0 lg:mt-[calc(var(--u)*2.1)]"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: ready ? 1 : 0 }}
          transition={{ duration: 1.6, ease: EASE.out, delay: 1.3 }}
        />

        {/* award + profiles */}
        <motion.div
          className="flex flex-col items-center justify-center gap-7 px-6 pt-6 lg:min-h-0 lg:flex-1 lg:flex-row lg:gap-0 lg:px-0 lg:pt-[calc(var(--u)*0.4)] lg:pb-[calc(var(--u)*0.8)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: ready ? 1 : 0 }}
          transition={{ duration: DUR.slow, delay: 1.6 }}
        >
          <div className="flex items-center gap-3 lg:gap-[calc(var(--u)*1.3)]">
            <Laurel side="left" active={ready} delay={1.7} className="h-16 w-8 lg:h-[calc(var(--u)*6.4)] lg:w-[calc(var(--u)*3.2)]" />
            <div className="text-center">
              <p className="font-display text-[length:0.62rem] font-semibold tracking-[0.34em] text-ivory/85 uppercase lg:text-[length:calc(var(--u)*0.85)]">
                {AWARD.label}
              </p>
              <p className="mt-1 font-display text-[length:1.5rem] leading-none font-medium tracking-[0.13em] text-ivory uppercase lg:mt-[calc(var(--u)*0.5)] lg:text-[length:calc(var(--u)*1.85)]">
                {AWARD.title}
              </p>
              <p className="mt-2 font-display text-[length:0.6rem] leading-[1.7] font-semibold tracking-[0.24em] text-gold uppercase lg:mt-[calc(var(--u)*0.7)] lg:text-[length:calc(var(--u)*0.8)]">
                {AWARD.festivalShort}
                <br />
                {AWARD.season}
              </p>
            </div>
            <Laurel side="right" active={ready} delay={1.7} className="h-16 w-8 lg:h-[calc(var(--u)*6.4)] lg:w-[calc(var(--u)*3.2)]" />
          </div>

          <Divider className="lg:mr-[calc(var(--u)*6.1)] lg:ml-[calc(var(--u)*5.6)]" />

          <div className="flex items-center gap-7 sm:gap-10 lg:gap-0">
            <a
              href={PROFILES.wikipedia.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 transition-opacity hover:opacity-85 lg:gap-[calc(var(--u)*1.1)]"
            >
              <WikiGlobe className="h-9 w-9 shrink-0 lg:h-[calc(var(--u)*4)] lg:w-[calc(var(--u)*4)]" />
              <span>
                <span className="block font-display text-[length:1.15rem] leading-none tracking-[0.05em] text-ivory uppercase [font-variant-caps:small-caps] lg:text-[length:calc(var(--u)*1.55)]">
                  Wikipedia
                </span>
                <span className="mt-1 block font-display text-[length:0.55rem] font-semibold tracking-[0.24em] text-gold uppercase lg:mt-[calc(var(--u)*0.5)] lg:text-[length:calc(var(--u)*0.72)]">
                  Featured Profile
                </span>
              </span>
            </a>

            <Divider className="lg:mr-[calc(var(--u)*3.2)] lg:ml-[calc(var(--u)*3)]" />
            <span aria-hidden className="h-9 w-px bg-line lg:hidden" />

            <a
              href={PROFILES.imdb.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 transition-opacity hover:opacity-85 lg:gap-[calc(var(--u)*1.5)]"
            >
              {/* PLACEHOLDER — typographic stand-in for the IMDb badge. TODO(client): swap for the official IMDb logo asset if required. */}
              <span className="rounded-[3px] bg-gradient-to-b from-[#f7d57c] to-[#c9912f] px-2.5 py-1 font-body text-lg leading-none font-bold tracking-tight text-ink lg:rounded-[calc(var(--u)*0.3)] lg:px-[calc(var(--u)*0.9)] lg:py-[calc(var(--u)*0.7)] lg:text-[length:calc(var(--u)*1.9)]">
                IMDb
              </span>
              <span className="font-display text-[length:0.55rem] leading-[1.8] font-semibold tracking-[0.24em] text-gold uppercase lg:text-[length:calc(var(--u)*0.78)]">
                Film Credits
                <br />
                &amp; Profile
              </span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}