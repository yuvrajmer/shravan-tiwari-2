import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { CountUp } from '../components/CountUp'
import { Laurel } from '../components/Laurel'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { AWARD, PLATFORMS, REACH } from '../content/site'
import { DUR, EASE, VIEWPORT } from '../design/tokens'

export function Awards() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -120px 0px' })

  return (
    <section id="awards" className="relative border-t border-line-soft bg-ink py-20 md:py-28">
      <div className="mx-auto max-w-[1100px] px-6 lg:px-10">
        <SectionHeading eyebrow="Awards" title="Recognition & Reach" align="center" />

        {/* the award */}
        <div ref={ref} className="mt-14 flex items-center justify-center gap-4 md:gap-8">
          <Laurel side="left" active={inView} className="h-28 w-14 md:h-44 md:w-[5.5rem]" />
          <div className="text-center">
            <Reveal>
              <p className="font-display text-[0.7rem] font-semibold tracking-[0.35em] text-ivory/80 uppercase md:text-xs">{AWARD.label}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="text-gold-metal mt-2 font-display text-[clamp(2.2rem,6vw,4.2rem)] leading-none font-medium tracking-[0.05em] uppercase">
                {AWARD.title}
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-4 font-display text-[0.72rem] leading-loose font-semibold tracking-[0.24em] text-gold uppercase md:text-[0.8rem]">
                {AWARD.festival}
                <br />
                {AWARD.season} · <span className="text-ivory">{AWARD.film}</span>
              </p>
            </Reveal>
          </div>
          <Laurel side="right" active={inView} className="h-28 w-14 md:h-44 md:w-[5.5rem]" />
        </div>

        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-md text-center text-mist">Holy Father also collected multiple international awards on its festival run.</p>
        </Reveal>

        {/* reach — three numbers */}
        <ul className="mt-16 grid gap-10 border-y border-line py-12 text-center md:grid-cols-3 md:gap-0 md:divide-x md:divide-line">
          {REACH.map((r, i) => (
            <motion.li
              key={r.label}
              className="px-4"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: DUR.base, ease: EASE.out, delay: i * 0.1 }}
            >
              <p className="text-gold-metal font-display text-[3.4rem] leading-none font-medium md:text-[4.2rem]">
                <CountUp to={r.value} suffix={r.suffix} plain={'plain' in r && r.plain} />
              </p>
              <p className="mt-3 font-display text-base tracking-[0.12em] text-ivory uppercase">{r.label}</p>
              <p className="mt-1 text-sm text-mist">{r.detail}</p>
            </motion.li>
          ))}
        </ul>

        {/* platforms */}
        <Reveal delay={0.1}>
          <p className="mt-12 text-center text-sm text-mist">Streaming &amp; distribution</p>
          <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {PLATFORMS.map((p) => (
              <li key={p} className="font-display text-xl text-ivory/85">
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}