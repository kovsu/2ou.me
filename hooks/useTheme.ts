'use client'

import { useTheme as useNextTheme } from 'next-themes'
import { useCallback, useSyncExternalStore } from 'react'

const subscribe = () => () => {}
const getSnapshot = () => true
const getServerSnapshot = () => false

export function useTheme() {
  const { theme, setTheme, systemTheme } = useNextTheme()
  const mounted = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  const isDark =
    mounted && (theme === 'dark' || (theme === 'system' && systemTheme === 'dark'))

  const toggleTheme = useCallback(
    (e: React.MouseEvent) => {
      const nextTheme = isDark ? 'light' : 'dark'

      if (
        !document.startViewTransition ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        setTheme(nextTheme)
        return
      }

      const x = e.clientX
      const y = e.clientY
      const maxRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      )

      const transition = document.startViewTransition(() => {
        setTheme(nextTheme)
      })

      document.documentElement.classList.add('theme-transition')

      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${maxRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 500,
            easing: 'ease-out',
            pseudoElement: '::view-transition-new(root)',
          },
        )
      })

      transition.finished.then(() => {
        document.documentElement.classList.remove('theme-transition')
      })
    },
    [isDark, setTheme],
  )

  return {
    isDark,
    toggleTheme,
    mounted,
  }
}
