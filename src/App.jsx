import Navbar from './components/navigation/Navbar'
import HeroSection from './components/sections/HeroSection'
import AboutSection from './components/sections/AboutSection'
import SkillsSection from './components/sections/SkillsSection'
import ExperienceSection from './components/sections/ExperienceSection'

function App() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="mt-20">
          <HeroSection />
            <AboutSection />
            <SkillsSection />
            <ExperienceSection />
      </main>
    </>
  )
}

export default App
