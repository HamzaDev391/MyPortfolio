import { scrollToSection } from '../../utils/scrollToSection'

const NavLink = ({ id, label, active, onClick }) => {
  const handle = (e) => {
    e.preventDefault()
    if (onClick) onClick(id)
    scrollToSection(id)
  }

  return (
    <button
      onClick={handle}
      className={`px-3 py-2 rounded-md text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
        active ? 'text-primary' : 'text-textSecondary hover:text-primary'
      }`}
    >
      {label}
    </button>
  )
}

export default NavLink
