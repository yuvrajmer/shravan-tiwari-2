interface Props {
  className?: string
}

/** "ST" monogram — S + a taller T whose stem drops below the baseline. */
export function Monogram({ className = '' }: Props) {
  return (
    <span aria-hidden className={`relative inline-flex items-end font-display leading-none ${className}`}>
      <span className="text-gold-metal font-medium">S</span>
      <span className="text-gold-metal relative -ml-[0.14em] mb-[0.06em] text-[1.08em] font-medium after:absolute after:top-[34%] after:left-1/2 after:h-[88%] after:w-px after:bg-gold after:content-['']">
        T
      </span>
    </span>
  )
}
