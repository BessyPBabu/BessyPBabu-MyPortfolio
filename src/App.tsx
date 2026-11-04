import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Journey from './components/Journey'
import Projects from './components/Projects'
import Notes from './components/Notes'
import Process from './components/Process'
import Skills from './components/Skills'
import Beyond from './components/Beyond'
import Research from './components/Research'
import Contact from './components/Contact'
import { site } from './data/content'

export default function App() {
  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <About />
        <Journey />
        <Projects />
        <Notes />
        <Process />
        <Skills />
        <Beyond />
        <Research />
        <Contact />
      </main>
      <footer className="border-t border-line">
        <p className="wrap py-8 font-mono text-xs text-muted">{site.footer}</p>
      </footer>
    </>
  )
}
