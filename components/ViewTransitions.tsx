'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export function ViewTransitions() {
  const router = useRouter()

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      const anchor = (e.target as HTMLElement).closest('a')
      if (!anchor) return

      const href = anchor.getAttribute('href')
      if (!href) return

      // Skip: external links, hash-only, download, new tab
      if (
        anchor.target === '_blank' ||
        anchor.hasAttribute('download') ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey ||
        e.button !== 0
      ) return

      try {
        const url = new URL(href, window.location.origin)
        // Skip external links
        if (url.origin !== window.location.origin) return
        // Skip hash-only links
        if (url.pathname === window.location.pathname && url.hash) return
      } catch {
        return
      }

      e.preventDefault()

      if (
        !document.startViewTransition ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        router.push(href)
        return
      }

      document.startViewTransition(() => {
        router.push(href)
      })
    }

    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [router])

  return null
}
