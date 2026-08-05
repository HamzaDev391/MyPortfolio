import { useEffect, useState, useCallback } from 'react'
import Container from '../layout/Container'
import { NAV_SECTIONS } from '../../constants/navSections'
import NavLink from './NavLink'
import ThemeToggle from './ThemeToggle'
import MobileMenu from './MobileMenu'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeId, setActiveId] = useState(null)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)

      // determine active section
      let current = null
      for (const s of NAV_SECTIONS) {
        const el = document.getElementById(s.id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= 120 && rect.bottom > 120) {
          current = s.id
          break
        }
      }
      setActiveId(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggleMobile = useCallback(() => setMobileOpen((v) => !v), [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors backdrop-blur-sm ${
        scrolled ? 'bg-surface/80 ring-1 ring-inset ring-border' : 'bg-transparent'
      }`}
    >
      <Container className="flex items-center justify-between py-3">
        <div className="flex items-center gap-4">
          <a href="#" className="text-lg font-semibold">
            Muhammad Hamza
          </a>
          <nav className="hidden md:flex items-center gap-2" aria-label="Primary">
            {NAV_SECTIONS.map((s) => (
              <NavLink key={s.id} id={s.id} label={s.label} active={activeId === s.id} />
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden md:flex items-center gap-2">
            <ThemeToggle />
            <a href="/resume.pdf" className="px-3 py-2 rounded-md border">Resume</a>
            <a href="#" className="px-3 py-2 rounded-md border">GitHub</a>
          </div>

          <button
            onClick={toggleMobile}
            className="md:hidden px-2 py-1 rounded-md border"
            aria-label="Open menu"
          >
            ☰
          </button>
        </div>
      </Container>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} activeId={activeId} />
    </header>
  )
}

export default Navbar
