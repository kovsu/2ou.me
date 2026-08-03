import { useEffect, useState } from 'react'
import { THEME_STORAGE_KEY, applyTheme, resolvedTheme } from '../lib/theme'
import type { Theme } from '../lib/theme'

/**
 * Theme flips in a single frame — a printed world has no animation between
 * night and day, the light is simply on or off.
 */
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null)

  useEffect(() => {
    setTheme(resolvedTheme())
  }, [])

  if (theme === null) {
    return <span className="themeToggle themeToggleGhost" aria-hidden="true" />
  }

  // Read the live theme instead of the render's: two clicks inside one frame
  // share a stale closure, and the toggle must always mean "the other one".
  const flip = () => {
    const next: Theme = resolvedTheme() === 'light' ? 'dark' : 'light'
    localStorage.setItem(THEME_STORAGE_KEY, next)
    applyTheme(next)
    setTheme(next)
  }

  return (
    <button
      type="button"
      className="themeToggle"
      aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
      onClick={flip}
    >
      <span aria-hidden="true" lang="ja">
        {theme === 'light' ? '夜' : '日'}
      </span>
    </button>
  )
}
