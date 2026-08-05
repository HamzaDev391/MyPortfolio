import NavLink from './NavLink'
import ThemeToggle from './ThemeToggle'
import { NAV_SECTIONS } from '../../constants/navSections'

const MobileMenu = ({ open, onClose, activeId }) => {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <nav
        aria-label="Mobile navigation"
        className="bg-surface dark:bg-darkSurface max-w-xs w-full h-full p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="text-lg font-semibold">Muhammad Hamza</div>
          <button onClick={onClose} aria-label="Close menu" className="text-xl">✕</button>
        </div>
        <ul className="space-y-4">
          {NAV_SECTIONS.map((s) => (
            <li key={s.id}>
              <NavLink id={s.id} label={s.label} active={activeId === s.id} />
            </li>
          ))}
        </ul>
        <div className="mt-6 flex items-center gap-3">
          <ThemeToggle />
          <a href="/resume.pdf" className="px-3 py-2 rounded-md border">Resume</a>
          <a href="#" className="px-3 py-2 rounded-md border">GitHub</a>
        </div>
      </nav>
    </div>
  )
}

export default MobileMenu
