import { useEffect, useRef, useState } from 'react'
import type { TOCItemType } from 'fumadocs-core/toc'
import { useReducedMotion } from 'motion/react'
import rough from 'roughjs'

const HINT_KEY = '2ou:toc-hint'

function TocHint() {
  const ref = useRef<SVGSVGElement>(null)
  const [show, setShow] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (localStorage.getItem(HINT_KEY)) return
    setShow(true)
    const dismiss = () => {
      localStorage.setItem(HINT_KEY, '1')
      setShow(false)
    }
    const timer = window.setTimeout(dismiss, 6000)
    window.addEventListener('pointerdown', dismiss, { once: true })
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('pointerdown', dismiss)
    }
  }, [])

  useEffect(() => {
    const svg = ref.current
    if (!svg || !show) return
    const rc = rough.svg(svg)
    const stroke = { stroke: '#b3d6bb', strokeWidth: 1.7, roughness: 1.6, seed: 11 }
    const shaft = rc.curve(
      [
        [6, 29],
        [30, 15],
        [58, 11],
      ],
      stroke,
    )
    const headA = rc.line(58, 11, 46, 5, stroke)
    const headB = rc.line(58, 11, 47, 19, stroke)
    for (const node of [shaft, headA, headB]) svg.appendChild(node)

    if (!reduced) {
      for (const path of svg.querySelectorAll('path')) {
        const len = path.getTotalLength()
        path.style.strokeDasharray = `${len}`
        path.style.strokeDashoffset = '0'
        path.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], {
          duration: 520,
          easing: 'ease-out',
        })
      }
    }
    return () => {
      svg.replaceChildren()
    }
  }, [show, reduced])

  if (!show) return null
  return (
    <div className="tocHint" aria-hidden="true">
      <span>Contents</span>
      <svg ref={ref} width="66" height="34" viewBox="0 0 66 34" />
    </div>
  )
}

const BAND = 0.62
const MIN_GAP = 20
const READ_LINE = 130

function relax(tops: number[], gap: number) {
  const out = [...tops]
  for (let i = 1; i < out.length; i++) out[i] = Math.max(out[i], out[i - 1] + gap)
  const last = out.length - 1
  if (last >= 0 && out[last] > 1) {
    out[last] = 1
    for (let i = last - 1; i >= 0; i--) out[i] = Math.min(out[i], out[i + 1] - gap)
  }
  return out.map((v) => Math.min(1, Math.max(0, v)))
}

function Rail({ items }: { items: TOCItemType[] }) {
  const [fractions, setFractions] = useState<number[]>([])
  const [band, setBand] = useState(600)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const article = document.querySelector('article')
    if (!article) return

    let first = 0
    let bottom = 0

    const measure = () => {
      const heads = items.map((item) => document.getElementById(item.url.slice(1)))
      if (heads.some((el) => !el)) {
        setFractions([])
        return
      }
      const tops = (heads as HTMLElement[]).map(
        (el) => el.getBoundingClientRect().top + window.scrollY,
      )
      first = tops[0]
      bottom = article.getBoundingClientRect().bottom + window.scrollY
      const span = Math.max(1, bottom - first)
      setFractions(tops.map((t) => (t - first) / span))
      setBand(Math.max(1, window.innerHeight * BAND))
    }

    let raf = 0
    const track = () => {
      raf = 0
      const start = first - READ_LINE
      const end = Math.max(start + 1, bottom - window.innerHeight)
      setProgress(Math.min(1, Math.max(0, (window.scrollY - start) / (end - start))))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(track)
    }

    measure()
    track()
    const ro = new ResizeObserver(() => {
      measure()
      track()
    })
    ro.observe(document.body)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      ro.disconnect()
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [items])

  if (fractions.length !== items.length) return null

  let readIndex = -1
  for (let i = 0; i < fractions.length; i++) {
    if (fractions[i] <= progress) readIndex = i
    else break
  }

  const labelTops = relax(fractions, MIN_GAP / band)

  return (
    <nav className="tocRail" aria-label="On this page" style={{ height: band }}>
      {items.map((item, i) => {
        const state = i === readIndex ? 'on' : i < readIndex ? 'past' : 'ahead'
        const segTop = fractions[i] * band
        const segEnd = (fractions[i + 1] ?? 1) * band
        return (
          <a key={item.url} href={item.url} data-state={state}>
            <span
              className="tocTick"
              aria-hidden="true"
              style={{ top: segTop, height: Math.max(6, segEnd - segTop - 5) }}
            />
            <span className="tocLabel" style={{ top: labelTops[i] * band }}>
              {item.title}
            </span>
          </a>
        )
      })}
    </nav>
  )
}

export function TocRail({ items }: { items: TOCItemType[] }) {
  if (items.length === 0) return null
  return (
    <>
      <div className="tocHit" aria-hidden="true" />
      <div className="tocWrap">
        <TocHint />
        <Rail items={items} />
      </div>
    </>
  )
}
