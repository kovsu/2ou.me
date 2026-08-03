import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { type InkPhase, inkClipPath, inkTransition, nextInkPhase } from './toc-ink'

/**
 * Wires one hoverable/focusable row to the toc-ink state machine. Listeners go
 * on a wrapper element rather than the link itself because TanStack's Link
 * claims onMouseEnter/onFocus for `defaultPreload: 'intent'` and overwrites
 * anything passed alongside. focusin/focusout bubble, which is what gives
 * keyboard users the same ink sweep as the pointer.
 */
export function useInk<T extends HTMLElement>() {
  const reducedMotion = useReducedMotion()
  const [phase, setPhase] = useState<InkPhase>('hidden')
  const host = useRef<T>(null)
  const active = useRef(false)

  // Re-entering mid-exit does NOT interrupt the exit: animating back to
  // INK_FULL from a half-swept band would drag the left edge leftwards, which
  // reads as the ink reversing. The pointer state is recorded instead and the
  // effect below replays the sweep once the exit has finished and the band is
  // no longer painted.
  useEffect(() => {
    const el = host.current
    if (!el) return
    const enter = () => {
      active.current = true
      setPhase((current) => nextInkPhase(current, 'activate', true))
    }
    const leave = () => {
      active.current = false
      setPhase((current) => nextInkPhase(current, 'deactivate', false))
    }
    el.addEventListener('mouseenter', enter)
    el.addEventListener('mouseleave', leave)
    el.addEventListener('focusin', enter)
    el.addEventListener('focusout', leave)
    return () => {
      el.removeEventListener('mouseenter', enter)
      el.removeEventListener('mouseleave', leave)
      el.removeEventListener('focusin', enter)
      el.removeEventListener('focusout', leave)
    }
  }, [])

  // `hidden` is reached only with nothing painted, so restarting from it is a
  // cut no one can see — the queued re-entry always plays left to right.
  useEffect(() => {
    setPhase(nextInkPhase(phase, 'resume', active.current))
  }, [phase])

  return {
    host,
    clipPath: inkClipPath(phase),
    transition: inkTransition(phase, reducedMotion),
    settle: () => setPhase((current) => nextInkPhase(current, 'settled', active.current)),
  }
}
