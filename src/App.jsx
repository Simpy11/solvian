import { useSmoothScroll } from './hooks/useSmoothScroll.js'
import HeroSection from './sections/HeroSection.jsx'
import WorkSection from './sections/WorkSection.jsx'
import ServicesSection from './sections/ServicesSection.jsx'
import BusinessSolutionsSection from './sections/BusinessSolutionsSection.jsx'
import AboutSection from './sections/AboutSection.jsx'
import LeadershipSection from './sections/LeadershipSection.jsx'
import DevelopmentProcessSection from './sections/DevelopmentProcessSection.jsx'
import TechnologyStackSection from './sections/TechnologyStackSection.jsx'
import WhySolvianSection from './sections/WhySolvianSection.jsx'
import ContactSection from './sections/ContactSection.jsx'

function App() {
  useSmoothScroll()

  return (
    <main className="app-shell page-shell">
      <HeroSection />
      <WorkSection />
      <ServicesSection />
      <BusinessSolutionsSection />
      <AboutSection />
      <LeadershipSection />
      <DevelopmentProcessSection />
      <TechnologyStackSection />
      <WhySolvianSection />
      <ContactSection />
    </main>
  )
}

export default App






