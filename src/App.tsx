import { Authority } from './components/Authority'
import { Contact } from './components/Contact'
import { ConversionCTA } from './components/ConversionCTA'
import { FloatingWhatsApp } from './components/FloatingWhatsApp'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Problems } from './components/Problems'
import { Process } from './components/Process'
import { Products } from './components/Products'
import { Reveal } from './components/Reveal'
import { Segments } from './components/Segments'
import { SocialProof } from './components/SocialProof'
import { Solutions } from './components/Solutions'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Reveal>
          <Problems />
        </Reveal>
        <Reveal>
          <Authority />
        </Reveal>
        <Reveal>
          <Solutions />
        </Reveal>
        <Reveal>
          <Products />
        </Reveal>
        <Reveal>
          <Segments />
        </Reveal>
        <Reveal>
          <Process />
        </Reveal>
        <Reveal>
          <ConversionCTA />
        </Reveal>
        <Reveal>
          <SocialProof />
        </Reveal>
        <Reveal>
          <Contact />
        </Reveal>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}

export default App
