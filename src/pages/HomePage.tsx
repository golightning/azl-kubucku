import useSEO from '../hooks/useSEO'
import Header from '../components/Header/Header'
import Hero from '../components/Hero/Hero'
import Services from '../components/Services/Services'
import Showcase from '../components/Showcase/Showcase'
import Projects from '../components/Projects/Projects'
import Reviews from '../components/Reviews/Reviews'
import Contact from '../components/Contact/Contact'
import Footer from '../components/Footer/Footer'

export default function HomePage() {
  useSEO({
    title: 'AZL Kubukcu · CK Performance | Werkstatt & Tuning in Laichingen an der A8',
    description: 'Kfz-Werkstatt und Tuning in Laichingen an der A8: Diagnose, Reparatur, Kundendienst, auch auf der Durchreise. CK Performance: KW- und Null-Bar-Fahrwerke, Software, Auspuff. 4,9 Sterne bei Google.',
  })
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Showcase />
        <Projects />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
