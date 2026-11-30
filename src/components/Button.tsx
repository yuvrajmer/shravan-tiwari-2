import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
  href?: string
  onClick?: () => void
  type?: 'button' | 'submit'
  external?: boolean
  arrow?: boolean
  className?: string
}

const base =
  'group relative isolate inline-flex items-center justify-center gap-3 overflow-hidden border border-gold px-7 py-3.5 font-display text-[0.8rem] font-semibold uppercase tracking-[0.3em] text-gold transition-colors duration-500 before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:bg-gold before:transition-transform before:duration-500 before:ease-out before:content-[""] hover:text-ink hover:before:scale-x-100 cursor-pointer'

function Arrow() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 12"
      className="h-3 w-6 transition-transform duration-500 group-hover:translate-x-1.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      <path d="M0 6h22M17 1l5 5-5 5" />
    </svg>
  )
}

export function Button({ children, href, onClick, type = 'button', external, arrow = true, className = '' }: Props) {
  const content = (
    <>
      <span>{children}</span>
      {arrow && <Arrow />}
    </>
  )
  if (href) {
    return (
      <a
        href={href}
        className={`${base} ${className}`}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    )
  }
  return (
    <button type={type} onClick={onClick} className={`${base} ${className}`}>
      {content}
    </button>
  )
}
