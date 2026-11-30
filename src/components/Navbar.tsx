import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useState } from 'react'
import { SECTIONS, SITE } from '../content/site'
import { EASE } from '../design/tokens'
import { useActiveSection } from '../hooks/useActiveSection'
import { useBodyLock } from '../hooks/useBodyLock'
import { Monogram } from './Monogram'

const IDS = SECTIONS.map((s) => s.id)

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(IDS)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 40))
  useBodyLock(open)

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-500 ${
          scrolled || open ? 'border-b border-line-soft bg-ink/80 backdrop-blur-md' : 'border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-6 md:h-[4.5rem] lg:px-[6%]">
          <a href="#home" className="flex items-center gap-5" aria-label={`${SITE.name} — home`}>
            <Monogram className="text-[2.1rem]" />
            <span aria-hidden className="hidden h-9 w-px bg-line sm:block" />
            <span className="hidden font-display text-lg font-medium tracking-[0.42em] text-ivory uppercase sm:block md:text-xl">
              {SITE.name}
            </span>
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-10">
              {SECTIONS.map((s) => {
                const isActive = active === s.id
                return (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`relative block py-2 font-display text-[0.95rem] font-medium tracking-[0.1em] uppercase transition-colors duration-300 hover:text-gold-hi ${
                        isActive ? 'text-gold' : 'text-ivory'
                      }`}
                    >
                      {s.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-underline"
                          className="absolute inset-x-0 -bottom-0.5 h-px bg-gold"
                          transition={{ duration: 0.5, ease: EASE.out }}
                        />
                      )}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <button
            type="button"
            className="relative z-10 flex h-10 w-10 flex-col items-center justify-center gap-[7px] lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span className={`h-px w-6 bg-ivory transition-transform duration-300 ${open ? 'translate-y-[4px] rotate-45' : ''}`} />
            <span className={`h-px w-6 bg-ivory transition-transform duration-300 ${open ? '-translate-y-[4px] -rotate-45' : ''}`} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-center bg-ink/95 px-8 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <ul className="space-y-2">
              {SECTIONS.map((s, i) => (
                <motion.li
                  key={s.id}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.6, ease: EASE.out }}
                >
                  <a
                    href={`#${s.id}`}
                    onClick={() => setOpen(false)}
                    className={`block py-2 font-display text-5xl font-medium ${active === s.id ? 'text-gold' : 'text-ivory'}`}
                  >
                    {s.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
