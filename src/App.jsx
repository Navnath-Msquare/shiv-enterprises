import { useState, useCallback } from 'react'
import { MotionConfig, AnimatePresence, motion } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { ServicesSection } from './components/ServicesSection'
import { WorkshopGallery } from './components/WorkshopGallery'
import { CapabilitiesSection } from './components/CapabilitiesSection'
import { QuoteAndContactSection } from './components/QuoteAndContactSection'
import { Footer } from './components/Footer'
import { MobileActionBar } from './components/MobileActionBar'
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton'
import { SplashIntro } from './components/SplashIntro'

export function App() {
  const [showSplash, setShowSplash] = useState(true)
  const handleSplashComplete = useCallback(() => setShowSplash(false), [])

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {showSplash && <SplashIntro onComplete={handleSplashComplete} />}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showSplash ? 0 : 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="min-h-screen bg-[#090C12] text-slate-100 flex flex-col overflow-x-clip"
      >
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <ServicesSection />
          <WorkshopGallery />
          <CapabilitiesSection />
          <QuoteAndContactSection />
        </main>
        <Footer />
        <MobileActionBar />
        <WhatsAppFloatingButton />
      </motion.div>
    </MotionConfig>
  )
}

export default App
