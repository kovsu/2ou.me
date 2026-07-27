import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { annotate } from 'rough-notation'
import type { RoughAnnotation } from 'rough-notation/lib/model'
import rough from 'roughjs'
import { useInView, useReducedMotion } from 'motion/react'

const CHALK = {
  g: '#b3d6bb',
  b: '#a9c6e4',
  p: '#e4b3c0',
  w: '#faf9f5',
}

export type ChalkColor = keyof typeof CHALK

export function ChalkCircle({ color, children }: { color: ChalkColor; children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 1 })
  const reduced = useReducedMotion()
  const anno = useRef<RoughAnnotation | null>(null)

  useEffect(() => {
    if (!ref.current || !inView) return
    anno.current = annotate(ref.current, {
      type: 'circle',
      color: CHALK[color],
      strokeWidth: 1.8,
      padding: [2, 6],
      iterations: 2,
      animationDuration: reduced ? 0 : 650,
    })
    anno.current.show()
    return () => anno.current?.remove()
  }, [inView, color, reduced])

  return (
    <span ref={ref} className="nb">
      {children}
    </span>
  )
}

export function ChalkUnderline({
  color,
  show,
  children,
}: {
  color: ChalkColor
  show: 'inview' | 'hover'
  children: ReactNode
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 1 })
  const reduced = useReducedMotion()
  const anno = useRef<RoughAnnotation | null>(null)

  useEffect(() => {
    if (!ref.current) return
    anno.current = annotate(ref.current, {
      type: 'underline',
      color: CHALK[color],
      strokeWidth: 1.5,
      padding: 3,
      iterations: 2,
      multiline: true,
      animationDuration: reduced ? 0 : 420,
    })
    if (show === 'inview' && inView) anno.current.show()
    return () => anno.current?.remove()
  }, [inView, color, show, reduced])

  const hoverProps =
    show === 'hover'
      ? {
          onMouseEnter: () => anno.current?.show(),
          onMouseLeave: () => anno.current?.hide(),
          onFocus: () => anno.current?.show(),
          onBlur: () => anno.current?.hide(),
        }
      : {}

  return (
    <span ref={ref} {...hoverProps}>
      {children}
    </span>
  )
}

export function ChalkArrow({ color, label }: { color: ChalkColor; label: string }) {
  const ref = useRef<SVGSVGElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduced = useReducedMotion()

  useEffect(() => {
    const svg = ref.current
    if (!svg || !inView) return
    const rc = rough.svg(svg)
    const stroke = { stroke: CHALK[color], strokeWidth: 1.6, roughness: 1.5, seed: 7 }
    const shaft = rc.curve(
      [
        [42, 15],
        [24, 9],
        [5, 11],
      ],
      stroke,
    )
    const headA = rc.line(5, 11, 14, 6, stroke)
    const headB = rc.line(5, 11, 14, 16, stroke)
    for (const node of [shaft, headA, headB]) svg.appendChild(node)

    if (!reduced) {
      for (const path of svg.querySelectorAll('path')) {
        const len = path.getTotalLength()
        path.style.strokeDasharray = `${len}`
        path.style.strokeDashoffset = '0'
        path.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], {
          duration: 420,
          easing: 'ease-out',
        })
      }
    }
    return () => {
      svg.replaceChildren()
    }
  }, [inView, color, reduced])

  return (
    <span className="learnMark" aria-hidden="true">
      <svg ref={ref} width="48" height="22" viewBox="0 0 48 22" />
      <span className="learnText">{label}</span>
    </span>
  )
}
