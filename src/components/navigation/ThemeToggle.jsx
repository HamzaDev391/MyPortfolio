import { useCallback } from 'react'
import { useTheme } from '../../hooks/useTheme'

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme()

  const toggle = useCallback(() => {
    // cycle: light -> dark -> system -> light
    const next = theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light'
    setTheme(next)
  }, [theme, setTheme])

  return (
    <button
      aria-label="Toggle theme"
      onClick={toggle}
      className="px-3 py-2 rounded-md bg-transparent border border-transparent hover:border-border focus:outline-none"
    >
      {theme === 'dark' ? '🌙' : theme === 'light' ? '☀️' : '🖥️'}
    </button>
  )
}

export default ThemeToggle
