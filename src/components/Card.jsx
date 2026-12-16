import { useState } from 'react'
import Header from './Header'
import Navigation from './Navigation'
import AboutSection from './sections/AboutSection'
import SkillsSection from './sections/SkillsSection'
import WorkSection from './sections/WorkSection'
import ContactSection from './sections/ContactSection'
import Footer from './Footer'

export default function Card() {
  const [activeSection, setActiveSection] = useState('about')

  const renderSection = () => {
    switch (activeSection) {
      case 'about':
        return <AboutSection />
      case 'skills':
        return <SkillsSection />
      case 'work':
        return <WorkSection />
      case 'contact':
        return <ContactSection />
      default:
        return <AboutSection />
    }
  }

  return (
    <div style={{ 
      position: 'relative', 
      zIndex: 10, 
      height: '100%', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '1.5rem'
    }}>
      <div style={{ 
        width: '100%',
        maxWidth: '380px',
        background: 'rgba(255, 255, 255, 0.7)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(0, 0, 0, 0.06)',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 24px rgba(0, 0, 0, 0.04)'
      }}>
        <Header />
        <Navigation 
          activeSection={activeSection} 
          setActiveSection={setActiveSection} 
        />
        <div style={{ padding: '1.5rem 1.75rem', minHeight: '280px' }}>
          {renderSection()}
        </div>
        <Footer />
      </div>
    </div>
  )
}
