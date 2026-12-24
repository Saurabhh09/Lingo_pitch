import { useCallback, useRef } from 'react'
import { MotionConfig } from 'motion/react'
import { SITE_CONFIG, type SiteConfig } from './config/site'
import { StudioProvider } from './state/StudioProvider'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { EnquirySheet } from './components/EnquirySheet'
import { Hero } from './sections/Hero'
import { AfterClass } from './sections/AfterClass'
import { BrandStudio } from './sections/BrandStudio'
import { TryPractice } from './sections/TryPractice'
import { ClassGame } from './sections/ClassGame'
import { ProgressStory } from './sections/ProgressStory'
import { LiveBeta } from './sections/LiveBeta'
import { Pricing } from './sections/Pricing'
import { Process } from './sections/Process'
import { ContactSection, FaqSection } from './sections/FaqContact'

export function AppContent({ config = SITE_CONFIG }: { config?: SiteConfig }) {
  const instituteInputRef = useRef<HTMLInputElement>(null)

  const handleJumpToStudio = useCallback(() => {
    const el = document.getElementById('studio')
    if (el) {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
    }
    window.setTimeout(() => {
      instituteInputRef.current?.focus({ preventScroll: true })
    }, 220)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header onJumpToStudio={handleJumpToStudio} />
      <main id="main-content">
        <Hero onJumpToStudio={handleJumpToStudio} config={config} />
        <AfterClass onJumpToStudio={handleJumpToStudio} />
        <BrandStudio instituteInputRef={instituteInputRef} config={config} />
        <TryPractice />
        <ClassGame />
        <ProgressStory />
        <LiveBeta onJumpToStudio={handleJumpToStudio} config={config} />
        <Pricing config={config} />
        <Process />
        <FaqSection config={config} />
        <ContactSection onJumpToStudio={handleJumpToStudio} config={config} />
      </main>
      <Footer config={config} />
      <EnquirySheet config={config} />
    </MotionConfig>
  )
}

export default function App() {
  return (
    <StudioProvider>
      <AppContent />
    </StudioProvider>
  )
}
