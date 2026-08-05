import Navbar from './components/navigation/Navbar'
import HeroSection from './components/sections/HeroSection'
import AboutSection from './components/sections/AboutSection'
import SkillsSection from './components/sections/SkillsSection'
import ExperienceSection from './components/sections/ExperienceSection'
import EducationSection from './components/sections/EducationSection'
import FeaturedProjectsSection from './components/sections/FeaturedProjectsSection'
import BeyondCodeSection from './components/sections/BeyondCodeSection'
import Footer from './components/layout/Footer'

function App() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="mt-20">
          <HeroSection />
            <AboutSection />
            <SkillsSection />
            <ExperienceSection />
            <EducationSection />
            <FeaturedProjectsSection />
            <BeyondCodeSection />
      </main>
      <Footer />
    </>
  )
}

export default App
