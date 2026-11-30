import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ASSETS } from '../assets/registry'
import { Chapters } from '../components/Chapters'
import { Craft } from '../components/Craft'
import { FilmStrip } from '../components/FilmStrip'
import { CountUp } from '../components/CountUp'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { FILMS } from '../content/films'
import { ABOUT, SITE } from '../content/site'
import { EASE, VIEWPORT } from '../design/tokens'

const features = FILMS.filter((f) => f.kind === 'feature').length
const series = FILMS.filter((f) => f.kind === 'series').length
const debutYear = Math.min(...FILMS.map((f) => f.year))

const STATS = [
  { value: features, label: 'Feature films' },
  { value: series, label: 'Series' },
  { value: SITE.year - debutYear, label: 'Years directing', suffix: '+' },
] as const

function Portrait() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '7%'])

  return (
    <div ref={ref} className="relative mx-auto max-w-md lg:max-w-none">
      <div aria-hidden className="absolute -right-4 -bottom-4 h-full w-full border border-line" />
      <motion.div
        className="relative aspect-[4/5] overflow-hidden bg-ink-2"
        initial={{ clipPath: 'inset(100% 0 0 0)' }}
        whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
        viewport={VIEWPORT}
        transition={{ duration: 1.3, ease: EASE.inOut }}
      >
        <motion.img
          src={ASSETS.portrait.full}
          alt="Shravan Tiwari, filmmaker"
          loading="lazy"
          className="h-[118%] w-full object-cover object-[50%_30%]"
          style={{ y }}
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent via-40% to-transparent" />
        <p className="absolute bottom-5 left-5 font-display text-xs font-semibold tracking-[0.35em] text-gold uppercase">
          Writer · Director · Editor
        </p>
      </motion.div>
    </div>
  )
}

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-ink py-24 md:py-36">
      <div className="relative mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Portrait />
            </div>
          </div>

          <div className="lg:col-span-7">
            <SectionHeading eyebrow="About" title={ABOUT.heading} />
            <Reveal delay={0.1}>
              <p className="mt-9 font-display text-[1.45rem] leading-[1.5] text-ivory/95 md:text-[1.65rem]">{ABOUT.intro}</p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <span className="eyebrow !text-[0.68rem]">Inspired by</span>
                {ABOUT.influences.map((n) => (
                  <span
                    key={n}
                    className="border border-line px-4 py-1.5 font-display text-sm tracking-[0.18em] text-ivory uppercase"
                  >
                    {n}
                  </span>
                ))}
              </div>
            </Reveal>

            <Craft />

            <dl className="mt-12 grid grid-cols-3 divide-x divide-line border-y border-line">
              {STATS.map((s, i) => (
                <Reveal key={s.label} delay={0.1 * i} className="px-3 py-7 text-center sm:px-6">
                  <dd className="text-gold-metal font-display text-5xl leading-none font-medium md:text-6xl">
                    <CountUp to={s.value} suffix={'suffix' in s ? s.suffix : ''} />
                  </dd>
                  <dt className="mt-3 font-display text-[0.68rem] font-semibold tracking-[0.28em] text-mist uppercase">{s.label}</dt>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>


      </div>
      <div className="mt-20">
        <Reveal>
          <p className="eyebrow mb-8 text-center">The Journey · 35mm</p>
        </Reveal>
        <FilmStrip />
      </div>
    </section>
  )
}