import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Location } from './components/Location'
import { Modalities } from './components/Modalities'
import { Navbar } from './components/Navbar'
import { PreviewBadge } from './components/PreviewBadge'
import { Pricing } from './components/Pricing'
import { Rules } from './components/Rules'
import { Schedule } from './components/Schedule'

export default function App() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Modalities />
      <Schedule />
      <Pricing />
      <Experience />
      <Rules />
      <Location />
      <Footer />
      <PreviewBadge />
    </main>
  )
}


