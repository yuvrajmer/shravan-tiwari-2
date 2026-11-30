import { AnimatePresence } from 'framer-motion'
import { useCallback, useState } from 'react'
import { FilmModal } from './components/FilmModal'
import { Grain } from './components/Grain'
import { Intro } from './components/Intro'
import { Navbar } from './components/Navbar'
import { ScrollProgress } from './components/ScrollProgress'
import { getFilm } from './content/films'
import { About } from './sections/About'
import { Awards } from './sections/Awards'
import { Contact } from './sections/Contact'
import { Filmography } from './sections/Filmography'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Press } from './sections/Press'

interface ModalState {
  id: string
  autoplay: boolean
}

export default function App() {
  const [ready, setReady] = useState(false)
  const [modal, setModal] = useState<ModalState | null>(null)

  const reveal = useCallback(() => setReady(true), [])
  const openFilm = useCallback((id: string, autoplay = false) => setModal({ id, autoplay }), [])
  const closeFilm = useCallback(() => setModal(null), [])

  const film = modal ? getFilm(modal.id) : undefined

  return (
    <>
      <Grain />
      <ScrollProgress />
      <Intro onReveal={reveal} />
      <Navbar />
      <main>
        <Hero ready={ready} onOpenFilm={openFilm} />
        <About />
        <Filmography onOpenFilm={openFilm} />
        <Awards />
        <Press />
        <Contact />
      </main>
      <Footer />
      <AnimatePresence>
        {film && modal && <FilmModal key={film.id} film={film} autoplay={modal.autoplay} onClose={closeFilm} />}
      </AnimatePresence>
    </>
  )
}