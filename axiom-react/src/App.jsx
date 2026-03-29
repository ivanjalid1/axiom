import { useEffect, lazy, Suspense } from 'react'
const Scene = lazy(() => import('./components/Scene'))
import Nav from './components/Nav'
import Hero from './sections/Hero'
import Logos from './sections/Logos'
import Services from './sections/Services'
import Stats from './sections/Stats'
import About from './sections/About'
import Process from './sections/Process'
import Work from './sections/Work'
import Testimonials from './sections/Testimonials'
import CTA from './sections/CTA'
import Footer from './sections/Footer'

export default function App() {
  useEffect(() => {
    // Smooth cursor glow that follows mouse
    const glow = document.createElement('div')
    glow.className = 'cursor-glow'
    document.body.appendChild(glow)
    const move = (e) => {
      glow.style.left = e.clientX + 'px'
      glow.style.top = e.clientY + 'px'
    }
    window.addEventListener('mousemove', move)
    return () => {
      window.removeEventListener('mousemove', move)
      document.body.removeChild(glow)
    }
  }, [])

  return (
    <>
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
      <Nav />
      <main>
        <Hero />
        <Logos />
        <Services />
        <Stats />
        <About />
        <Process />
        <Work />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
