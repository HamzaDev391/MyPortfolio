import Navbar from './components/navigation/Navbar'

function App() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="mt-20">
        {/* Navigation-only phase: content sections will be added in later phases. */}
        <div style={{ minHeight: '100vh' }} />
      </main>
    </>
  )
}

export default App
