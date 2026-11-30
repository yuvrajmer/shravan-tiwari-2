import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { SectionHeading } from '../components/SectionHeading'
import { PRESS, PROFILES } from '../content/site'
import { DUR, EASE, VIEWPORT } from '../design/tokens'

interface CardProps {
  href?: string
  label: string
  title: ReactNode
  body: string
  index: number
}

function ProfileCard({ href, label, title, body, index }: CardProps) {
  const inner = (
    <>
      <p className="text-sm text-gold">{label}</p>
      <div className="mt-5 flex min-h-12 items-center">{title}</div>
      <p className="mt-5 leading-relaxed text-mist">{body}</p>
      {href && (
        <span className="mt-6 inline-flex items-center gap-3 font-display text-base text-gold transition-colors group-hover:text-gold-hi">
          Visit profile
          <svg
            aria-hidden
            viewBox="0 0 24 12"
            className="h-3 w-6 transition-transform duration-500 group-hover:translate-x-2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <path d="M0 6h22M17 1l5 5-5 5" />
          </svg>
        </span>
      )}
    </>
  )
  const cls = 'group block h-full border border-line-soft bg-ink-2/70 p-8 transition-colors duration-500'
  return (
    <motion.li
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: DUR.base, ease: EASE.out, delay: index * 0.1 }}
    >
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={`${cls} hover:border-gold`}>
          {inner}
        </a>
      ) : (
        <div className={cls}>{inner}</div>
      )}
    </motion.li>
  )
}

export function Press() {
  return (
    <section id="press" className="relative border-t border-line-soft bg-ink-2 py-20 md:py-28">
      <div className="mx-auto max-w-[1100px] px-6 lg:px-10">
        <SectionHeading eyebrow="Press" title={PRESS.heading} intro={PRESS.intro} />

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          <ProfileCard
            index={0}
            href={PROFILES.wikipedia.url}
            label="Featured profile"
            title={<span className="font-display text-[2.2rem] font-medium text-ivory">Wikipedia</span>}
            body="Biography, career overview and filmography."
          />
          <ProfileCard
            index={1}
            href={PROFILES.imdb.url}
            label="Film credits"
            title={<span className="rounded-[4px] bg-gold px-3 py-1 font-body text-2xl font-bold tracking-tight text-ink">IMDb</span>}
            body="Complete film and series credits and profile."
          />
          <ProfileCard
            index={2}
            label="Author"
            title={<span className="font-display text-[2.2rem] leading-none font-medium text-ivory">{PRESS.books.title}</span>}
            body={PRESS.books.body}
          />
        </ul>
      </div>
    </section>
  )
}