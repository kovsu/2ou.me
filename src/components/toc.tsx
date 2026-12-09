import { ChevronRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { TOCItemType } from 'fumadocs-core/toc'

const BAND = 0.62
const TARGET_SIZE = 44
const MIN_GAP = TARGET_SIZE + 4
const READ_LINE = 130

function useDesktopToc() {
  const [desktop, setDesktop] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1101px)')
    const sync = () => setDesktop(query.matches)
    sync()
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  return desktop
}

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
  const [scrolled, setScrolled] = useState(false)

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
      setScrolled(window.scrollY > 240)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(track)
    }

    const onResize = () => {
      measure()
      track()
    }

    measure()
    track()
    const ro = new ResizeObserver(onResize)
    ro.observe(document.body)
    window.addEventListener('resize', onResize, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', onResize)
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
    <div className="tocCol">
      <button
        type="button"
        className="tocTop"
        data-visible={scrolled || undefined}
        aria-label="Back to top"
        tabIndex={scrolled ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <span className="tocLabel">Top</span>
      </button>
      <nav className="tocRail" aria-label="On this page" style={{ height: band }}>
        {items.map((item, i) => {
          const state = i === readIndex ? 'on' : i < readIndex ? 'past' : 'ahead'
          const segTop = fractions[i] * band
          const segEnd = (fractions[i + 1] ?? 1) * band
          const labelTop = labelTops[i] * band
          const maxLinkTop = Math.max(0, band - TARGET_SIZE)
          const linkTop = Math.min(maxLinkTop, Math.max(0, labelTop - TARGET_SIZE / 2))
          return (
            <a key={item.url} href={item.url} data-state={state} style={{ top: linkTop }}>
              <span
                className="tocTick"
                aria-hidden="true"
                style={{ top: segTop - linkTop, height: Math.max(6, segEnd - segTop - 5) }}
              />
              <span className="tocLabel">{item.title}</span>
            </a>
          )
        })}
      </nav>
    </div>
  )
}

export function TocRail({ items }: { items: TOCItemType[] }) {
  const desktop = useDesktopToc()
  if (!desktop || items.length === 0) return null
  return (
    <>
      <div className="tocHit" aria-hidden="true" />
      <div className="tocWrap">
        <Rail items={items} />
      </div>
    </>
  )
}

export function TocMobile({ items }: { items: TOCItemType[] }) {
  if (items.length < 5) return null
  return (
    <details className="tocMobile">
      <summary>
        <ChevronRight size={14} strokeWidth={1.75} className="tocChevron" aria-hidden="true" />
        <span>On this page</span>
      </summary>
      <nav aria-label="On this page">
        {items.map((item) => (
          <a key={item.url} href={item.url} data-depth={item.depth}>
            {item.title}
          </a>
        ))}
      </nav>
    </details>
  )
}
