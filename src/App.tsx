import { useState } from 'react'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustedBy from './components/TrustedBy'
import Services from './components/Services'
import OurWork from './components/OurWork'
import Team from './components/Team'
import Contact from './components/Contact'
import Footer from './components/Footer'
import SplashScreen from './components/SplashScreen'
import { useScrollReveal } from './hooks/useScrollReveal'

export default function App() {
  useScrollReveal()
  const [showSplash, setShowSplash] = useState(true)

  return (
    <div className="min-h-screen bg-white font-sans">
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <TrustedBy />
        <Services />
        <OurWork />
        <Team />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
