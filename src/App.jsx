import Navbar from './components/navigation/Navbar'
import HeroSection from './components/sections/HeroSection'
import AboutSection from './components/sections/AboutSection'
import SkillsSection from './components/sections/SkillsSection'

function App() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="mt-20">
          <HeroSection />
            <AboutSection />
            <SkillsSection />
      </main>
    </>
  )
}

export default App
