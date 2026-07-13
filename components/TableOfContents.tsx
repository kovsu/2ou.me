'use client'

import { useEffect, useRef, useState } from 'react'
import { CarbonIcon } from '@/components/icons'
import { cn } from '@/lib/utils'

interface TocEntry {
  title: string
  url: string
  items: TocEntry[]
}

interface TableOfContentsProps {
  links: TocEntry[]
}

interface FlatEntry {
  id: string
  title: string
  depth: number
}

/* Reading anchor: a heading counts as read once it passes this viewport line. */
const READ_LINE = 130
/* Desktop map budget; past this, subsections fold out of the rail. */
const MAX_MAP_ENTRIES = 24
/* Minimum label spacing in px; positions relax while segments stay honest. */
const MIN_LABEL_GAP = 18
const MOBILE_TOC_HEIGHT = 48

/*
 * Keep label positions proportional where possible, but never closer than
 * `gap`. Forward pass pushes collisions down; if that overflows the band,
 * a backward pass pulls them up from the end.
 */
function relaxPositions(fracs: number[], gap: number): number[] {
  const out = [...fracs]
  for (let i = 1; i < out.length; i++) {
    out[i] = Math.max(out[i], out[i - 1] + gap)
  }
  if (out.length > 0 && out[out.length - 1] > 1) {
    out[out.length - 1] = 1
    for (let i = out.length - 2; i >= 0; i--) {
      out[i] = Math.min(out[i], out[i + 1] - gap)
    }
  }
  return out
}

function flattenLinks(items: TocEntry[], depth = 0): FlatEntry[] {
  return items.flatMap((item) => [
    { id: item.url.replace('#', ''), title: item.title, depth },
    ...flattenLinks(item.items ?? [], depth + 1),
  ])
}

/*
 * Anchor clicks stay native: Lenis is configured with `anchors` and owns
 * hash navigation, so intercepting here would fight its animation loop.
 * Mouse clicks blur the link so :focus-within releases the summoned rail.
 */
function TocLink({
  entry,
  className,
  onNavigate,
}: {
  entry: FlatEntry
  className?: string
  onNavigate?: () => void
}) {
  return (
    <a
      href={`#${entry.id}`}
      className={className}
      onClick={(event) => {
        if (event.detail > 0) event.currentTarget.blur()
        onNavigate?.()
      }}
    >
      {entry.title}
    </a>
  )
}

export function TableOfContents({ links }: TableOfContentsProps) {
  const entries = flattenLinks(links)
  const [isOpen, setIsOpen] = useState(false)
  const [showMobileBar, setShowMobileBar] = useState(false)
  const mobileBarVisibleRef = useRef(false)
  // Fraction of the article each heading sits at; the band maps the whole
  // article, first heading = 0 and article end = 1.
  const [fractions, setFractions] = useState<number[]>([])
  // Continuous reading progress through that same span, 0..1.
  const [progress, setProgress] = useState(0)
  // Band height in px, for converting the label gap into a fraction.
  const [bandHeight, setBandHeight] = useState(648)

  useEffect(() => {
    const article = document.querySelector('article')
    if (!article) return

    const headings = Array.from(
      article.querySelectorAll<HTMLElement>('h2[id], h3[id]'),
    )
    if (headings.length === 0) return
    const articleBody = article.querySelector<HTMLElement>('.article-prose')

    let first = 0
    let span = 1
    let bodyTop = 0

    const measure = () => {
      const tops = headings.map(
        (heading) => heading.getBoundingClientRect().top + window.scrollY,
      )
      bodyTop =
        (articleBody ?? headings[0]).getBoundingClientRect().top + window.scrollY
      bottom = article.getBoundingClientRect().bottom + window.scrollY
      first = tops[0]
      span = Math.max(1, bottom - first)
      setFractions(tops.map((top) => (top - first) / span))
      setBandHeight(Math.max(1, window.innerHeight * 0.72))
    }

    let bottom = 0

    let raf = 0
    const trackScroll = () => {
      raf = 0
      const nextMobileBarVisible = window.scrollY >= bodyTop - MOBILE_TOC_HEIGHT
      if (nextMobileBarVisible !== mobileBarVisibleRef.current) {
        mobileBarVisibleRef.current = nextMobileBarVisible
        setShowMobileBar(nextMobileBarVisible)
        if (!nextMobileBarVisible) setIsOpen(false)
      }

      // Two anchors: 0 when the first heading crosses the read line, 1 when
      // the article bottom meets the viewport bottom - so finishing the
      // page always completes the map.
      const start = first - READ_LINE
      const end = Math.max(start + 1, bottom - window.innerHeight)
      setProgress(
        Math.min(1, Math.max(0, (window.scrollY - start) / (end - start))),
      )
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(trackScroll)
    }

    measure()
    trackScroll()
    const resizeObserver = new ResizeObserver(() => {
      measure()
      trackScroll()
    })
    resizeObserver.observe(document.body)
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [links])

  if (entries.length === 0) return null

  // Deepest heading the reader has passed; drives label states everywhere.
  let readIndex = -1
  for (let i = 0; i < fractions.length; i++) {
    if (fractions[i] <= progress) readIndex = i
    else break
  }

  // Desktop map: fold subsections when over budget, then relax label
  // spacing. Segments keep true fractions; only label y-positions nudge.
  const folded = entries.length > MAX_MAP_ENTRIES
  const map = entries
    .map((entry, index) => ({ entry, index, frac: fractions[index] ?? 0 }))
    .filter((item) => !folded || item.entry.depth === 0)
  const labelFracs = relaxPositions(
    map.map((item) => item.frac),
    MIN_LABEL_GAP / bandHeight,
  )

  return (
    <nav aria-label="On this page" className="relative">
      <div
        className={cn(
          'relative border-b border-foreground/10 bg-background px-6 transition-[opacity,transform] duration-150 motion-reduce:transition-none md:px-12 xl:hidden',
          showMobileBar
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-full opacity-0',
        )}
      >
        {/* Mobile: scroll-triggered bar with an overlay disclosure. */}
        <button
          type="button"
          className="flex min-h-12 w-full items-center justify-between text-control-13 font-medium text-foreground/75 transition-colors duration-150 [@media(hover:hover)]:hover:text-foreground"
          onClick={() => setIsOpen((open) => !open)}
          aria-controls="article-toc"
          aria-expanded={isOpen}
        >
          <span>On this page</span>
          <CarbonIcon
            name="chevron-right"
            className={cn(
              'size-4 shrink-0 text-muted-foreground transition-transform duration-150',
              isOpen && 'rotate-90',
            )}
          />
        </button>

        <div
          id="article-toc"
          data-lenis-prevent
          className={cn(
            'absolute inset-x-0 top-full max-h-[60dvh] overflow-y-auto overscroll-contain border-b border-foreground/10 bg-background px-6 py-3 md:px-12',
            isOpen ? 'block' : 'hidden',
          )}
        >
          <ul className="mx-auto max-w-reading space-y-1">
            {entries.map((entry, index) => (
              <li key={entry.id} className={cn(entry.depth > 0 && 'pl-3')}>
                <TocLink
                  entry={entry}
                  onNavigate={() => setIsOpen(false)}
                  className={cn(
                    'flex min-h-10 items-center text-copy-14 transition-colors duration-150',
                    index <= readIndex
                      ? 'text-foreground/90'
                      : 'text-foreground/38 [@media(hover:hover)]:hover:text-foreground/68',
                  )}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/*
       * Desktop: the x.ai rail, a proportional map of the article inside a
       * viewport-fixed 72vh band at the right edge. Each entry sits at its
       * heading's fraction of the article, so the gaps mirror section
       * length. Read sections are bright, the one being read is accent,
       * the rest stay dim. Invisible and non-interactive at idle; an edge
       * hit strip or keyboard focus summons it. Devices without hover keep
       * it visible.
       */}
      <div className="group pointer-events-none fixed right-0 top-1/2 z-40 hidden h-[72vh] -translate-y-1/2 xl:block">
        <div
          aria-hidden
          className="absolute inset-y-0 right-0 w-16 [@media(hover:hover)]:pointer-events-auto"
        />
        <div
          className={cn(
            'relative h-full',
            'transition-[opacity,translate] duration-150',
            'pointer-events-auto',
            '[@media(hover:hover)]:pointer-events-none [@media(hover:hover)]:translate-x-1 [@media(hover:hover)]:opacity-0',
            '[@media(hover:hover)]:group-hover:pointer-events-auto [@media(hover:hover)]:group-hover:translate-x-0 [@media(hover:hover)]:group-hover:opacity-100',
            'group-focus-within:pointer-events-auto group-focus-within:translate-x-0 group-focus-within:opacity-100',
          )}
        >
          {/* Content track: one segment per mapped section, spanning its
              share of the article; the bright fill is continuous read
              progress. */}
          {map.map((item, j) => {
            const start = item.frac
            const end = map[j + 1]?.frac ?? 1
            const fill = Math.min(
              1,
              Math.max(0, (progress - start) / Math.max(0.0001, end - start)),
            )

            return (
              <div
                key={`track-${item.entry.id}`}
                aria-hidden
                style={{
                  top: `calc(${start * 100}% + 4px)`,
                  height: `calc(${(end - start) * 100}% - 8px)`,
                }}
                className="absolute right-4 w-[2px] overflow-hidden rounded-full bg-foreground/15"
              >
                <div
                  style={{ height: `${fill * 100}%` }}
                  className="w-full bg-foreground/60"
                />
              </div>
            )
          })}

          {map.map((item, j) => (
            <div
              key={item.entry.id}
              style={{ top: `${(labelFracs[j] ?? 0) * 100}%` }}
              className={cn(
                'absolute right-8 -translate-y-1/2 whitespace-nowrap text-right',
                item.entry.depth > 0 && 'pr-3',
              )}
            >
              <TocLink
                entry={item.entry}
                className={cn(
                  'block text-label-11 transition-colors duration-150',
                  item.index <= readIndex
                    ? 'text-foreground/90'
                    : 'text-foreground/35 [@media(hover:hover)]:hover:text-foreground/68',
                )}
              />
            </div>
          ))}
        </div>
      </div>
    </nav>
  )
}
