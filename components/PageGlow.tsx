'use client'

import { useEffect, useRef } from 'react'

const INTERACTIVE_GLOW_QUERY =
  '(min-width: 768px) and (hover: hover) and (prefers-reduced-motion: no-preference)'

/*
 * Ambient page glow. Echoes the homepage shader on every route and, on
 * desktop hover devices, drifts horizontally toward a mouse pointer with
 * heavy damping. Transform-only, so it never touches layout; smaller screens,
 * reduced motion, touch, and pen input get the static glow.
 */
export function PageGlow() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const media = window.matchMedia(INTERACTIVE_GLOW_QUERY)

    let raf = 0
    let listening = false
    let targetX = 0
    let x = 0

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return

      const ratio = event.clientX / window.innerWidth - 0.5
      targetX = ratio * 192

      if (!raf) raf = requestAnimationFrame(tick)
    }

    const tick = () => {
      const dx = targetX - x

      if (Math.abs(dx) <= 0.2) {
        x = targetX
        el.style.transform = `translateX(${x.toFixed(1)}px)`
        raf = 0
        return
      }

      x += dx * 0.04
      el.style.transform = `translateX(${x.toFixed(1)}px)`
      raf = requestAnimationFrame(tick)
    }

    const stop = () => {
      if (listening) {
        window.removeEventListener('pointermove', handleMove)
        listening = false
      }

      if (raf) {
        cancelAnimationFrame(raf)
        raf = 0
      }

      targetX = 0
      x = 0
      el.style.removeProperty('transform')
    }

    const sync = () => {
      if (!media.matches) {
        stop()
        return
      }

      if (!listening) {
        window.addEventListener('pointermove', handleMove, { passive: true })
        listening = true
      }
    }

    sync()
    media.addEventListener('change', sync)

    return () => {
      media.removeEventListener('change', sync)
      stop()
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden
      className="page-glow pointer-events-none absolute inset-x-0 top-0 h-screen"
    />
  )
}
