import { Moon, Sun } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { THEME_STORAGE_KEY, applyTheme, resolvedTheme } from '../lib/theme'
import type { Theme } from '../lib/theme'

function isEditableTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false
  const tag = target.tagName
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null)

  const flip = useCallback(() => {
    const next: Theme = resolvedTheme() === 'light' ? 'dark' : 'light'
    localStorage.setItem(THEME_STORAGE_KEY, next)
    applyTheme(next)
    setTheme(next)
  }, [])

  useEffect(() => {
    setTheme(resolvedTheme())
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.key !== 'd' ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.repeat ||
        isEditableTarget(event.target)
      ) {
        return
      }
      flip()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [flip])

  if (theme === null) {
    return <span className="themeToggle themeToggleGhost" aria-hidden="true" />
  }

  return (
    <button
      type="button"
      className="themeToggle"
      title="Toggle theme (D)"
      aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
      onClick={flip}
    >
      {theme === 'light' ? (
        <Moon size={15} strokeWidth={1.75} aria-hidden="true" />
      ) : (
        <Sun size={15} strokeWidth={1.75} aria-hidden="true" />
      )}
    </button>
  )
}
