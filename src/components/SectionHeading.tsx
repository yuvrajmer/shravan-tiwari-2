import { Reveal } from './Reveal'

interface Props {
  eyebrow: string
  title: string
  intro?: string
  align?: 'left' | 'center'
}

/** Small gold label, one clear title, optional one-line intro. */
export function SectionHeading({ eyebrow, title, intro, align = 'left' }: Props) {
  const center = align === 'center'
  return (
    <header className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <Reveal>
        <div className={`flex items-center gap-4 ${center ? 'justify-center' : ''}`}>
          <span aria-hidden className="block h-px w-10 bg-gold" />
          <span className="eyebrow !text-[0.72rem]">{eyebrow}</span>
        </div>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="mt-5 font-display text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.05] font-medium text-ivory">{title}</h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.12}>
          <p className="mt-4 text-base leading-relaxed text-mist md:text-[1.05rem]">{intro}</p>
        </Reveal>
      )}
    </header>
  )
}