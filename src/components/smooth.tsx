import type { ReactNode } from 'react'
import { ReactLenis } from 'lenis/react'
import { useReducedMotion } from 'motion/react'

export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion()
  if (reduced) return <>{children}</>

  return (
    <ReactLenis root options={{ lerp: 0.22, wheelMultiplier: 1, anchors: true }}>
      {children}
    </ReactLenis>
  )
}
