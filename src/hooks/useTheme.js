import { useEffect, useState } from 'react'

const THEME_KEY = 'portfolio-theme'
const getPreferredTheme = () => {
  if (typeof window === 'undefined') return 'light'
  const stored = window.localStorage.getItem(THEME_KEY)
  if (stored === 'light' || stored === 'dark' || stored === 'system') return stored
  return 'system'
}

const resolveTheme = (theme) => {
  if (theme === 'system') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }

  return theme
}

export const useTheme = () => {
  const [theme, setTheme] = useState(getPreferredTheme)

  useEffect(() => {
    const root = document.documentElement
    const currentTheme = resolveTheme(theme)
    root.classList.toggle('dark', currentTheme === 'dark')
    window.localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  return { theme, setTheme }
}
