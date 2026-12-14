import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Currently from './components/Currently'
import About from './components/About'
import Journey from './components/Journey'
import HowIWork from './components/HowIWork'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Principles from './components/Principles'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-emerald-brand focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">
          <Hero />
          <Currently />
          <About />
          <Journey />
          <HowIWork />
          <Skills />
          <Projects />
          <Principles />
          <Contact />
        </main>
        <Footer />
      </MotionConfig>
    </LazyMotion>
  )
}
