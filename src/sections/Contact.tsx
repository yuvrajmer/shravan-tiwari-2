import { useState } from 'react'
import type { FormEvent } from 'react'
import { Button } from '../components/Button'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { CONTACT, PROFILES } from '../content/site'

const field =
  'mt-2 w-full border-0 border-b font-normal tracking-normal normal-case border-line bg-transparent px-0 py-3 font-body text-base text-ivory placeholder:text-mist/50 transition-colors duration-300 focus:border-gold-hi focus:outline-none focus-visible:outline-none'
const label = 'block font-display text-[0.7rem] font-semibold tracking-[0.3em] text-gold uppercase'

export function Contact() {
  const [sent, setSent] = useState(false)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') ?? '')
    const email = String(data.get('email') ?? '')
    const topic = String(data.get('topic') ?? '')
    const message = String(data.get('message') ?? '')
    const subject = `[${topic}] Enquiry from ${name}`
    const body = `${message}\n\n— ${name} (${email})`
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <section id="contact" className="relative overflow-hidden border-t border-line-soft bg-ink py-20 md:py-28">
      <div className="relative mx-auto grid max-w-[1200px] gap-16 px-6 lg:grid-cols-2 lg:gap-24 lg:px-10">
        <div>
          <SectionHeading eyebrow="Contact" title={CONTACT.heading} intro={CONTACT.intro} />
          <Reveal delay={0.2}>
            <div className="mt-12 space-y-6">
              <div>
                <p className={label}>Email</p>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="mt-2 inline-block font-display text-2xl text-ivory transition-colors hover:text-gold-hi md:text-3xl"
                >
                  {CONTACT.email}
                </a>
              </div>
              <div>
                <p className={label}>Profiles</p>
                <p className="mt-2 flex gap-6 font-display text-xl text-ivory">
                  <a className="underline decoration-gold/50 underline-offset-8 hover:text-gold-hi" href={PROFILES.wikipedia.url} target="_blank" rel="noopener noreferrer">
                    Wikipedia
                  </a>
                  <a className="underline decoration-gold/50 underline-offset-8 hover:text-gold-hi" href={PROFILES.imdb.url} target="_blank" rel="noopener noreferrer">
                    IMDb
                  </a>
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <form onSubmit={onSubmit} className="space-y-8 border border-line-soft bg-ink/60 p-7 backdrop-blur md:p-10">
            <div className="grid gap-8 sm:grid-cols-2">
              <label className={label}>
                Name
                <input name="name" required autoComplete="name" className={field} placeholder="Your name" />
              </label>
              <label className={label}>
                Email
                <input name="email" type="email" required autoComplete="email" className={field} placeholder="you@email.com" />
              </label>
            </div>
            <label className={label}>
              Enquiry type
              <select name="topic" defaultValue={CONTACT.topics[0]} className={`${field} cursor-pointer`}>
                {CONTACT.topics.map((t) => (
                  <option key={t} value={t} className="bg-ink-2">
                    {t}
                  </option>
                ))}
              </select>
            </label>
            <label className={label}>
              Message
              <textarea name="message" required rows={5} className={`${field} resize-none`} placeholder="Tell us about your project or enquiry…" />
            </label>

            <div className="flex flex-wrap items-center gap-5">
              <Button type="submit">Send Message</Button>
              {sent && (
                <p role="status" className="font-display text-lg text-gold-hi italic">
                  Your email app should open with the message ready to send.
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}