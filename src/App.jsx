import Navbar from './components/navigation/Navbar'
import HeroSection from './components/sections/HeroSection'
import AboutSection from './components/sections/AboutSection'

function App() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="mt-20">
          <HeroSection />
          <AboutSection />
      </main>
    </>
  )
}

export default App
