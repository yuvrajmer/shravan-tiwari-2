import type { WordmarkTone } from '../content/site'

interface Props {
  lines: readonly string[]
  tone: WordmarkTone
  swoosh?: boolean
  /** Turns the "T" of the last line into a cross (Holy Father key art). */
  cross?: boolean
}

/** Last line carries the title weight; a first line (HOLY) sits smaller above it. */
function Line({ text, cross }: { text: string; cross: boolean }) {
  if (!cross) return <>{text}</>
  const i = text.toUpperCase().indexOf('T')
  if (i < 0) return <>{text}</>
  return (
    <>
      {text.slice(0, i)}
      <span className="relative inline-block">
        {text[i]}
        {/* the long stem of the cross — solid gold because the text itself is clipped to a gradient */}
        <span
          aria-hidden
          className="absolute top-[18%] left-1/2 h-[128%] w-[0.075em] -translate-x-1/2 bg-[#e9c47a]"
        />
        <span
          aria-hidden
          className="absolute top-[34%] left-1/2 h-[0.075em] w-[0.5em] -translate-x-1/2 bg-[#e9c47a]"
        />
      </span>
      {text.slice(i + 1)}
    </>
  )
}

/** Typographic title treatment for "Known for" — metallic gold / silver. */
export function Wordmark({ lines, tone, swoosh, cross = false }: Props) {
  const metal = tone === 'gold' ? 'text-gold-metal' : 'text-silver-metal'
  const single = lines.length === 1
  return (
    <span className="relative inline-flex flex-col items-center">
      <span
        className={`${metal} flex flex-col items-center font-display font-bold uppercase transition-[filter] duration-500 group-hover:brightness-125 ${
          single
            ? 'text-[length:min(7.2vw,1.9rem)] tracking-[0.13em] lg:text-[length:calc(var(--u)*2.45)]'
            : 'text-[length:min(7.2vw,1.9rem)] leading-[0.9] tracking-[0.03em] lg:text-[length:calc(var(--u)*2.7)]'
        }`}
        style={{ filter: 'drop-shadow(0 2px 8px rgb(0 0 0 / 0.7))' }}
      >
        {lines.map((l, i) => {
          const isLast = i === lines.length - 1
          return (
            <span key={l} className={!single && !isLast ? 'text-[0.82em] tracking-[0.04em]' : ''}>
              <Line text={l} cross={cross && isLast} />
            </span>
          )
        })}
      </span>
      {swoosh && (
        <svg aria-hidden viewBox="0 0 120 10" className="mt-[0.15em] h-2 w-[84%] text-gold" fill="none">
          <path d="M2 6C30 1 90 1 118 6C90 4 30 4 2 6Z" fill="currentColor" />
        </svg>
      )}
    </span>
  )
}