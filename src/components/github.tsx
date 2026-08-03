import { useCallback, useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { useReducedMotion } from 'motion/react'

const USER = 'kovsu'

export const GITHUB_PROFILE_URL = `https://github.com/${USER}`
export const PR_SEARCH_URL = `https://github.com/search?q=is%3Apr+author%3A${USER}&type=pullrequests&s=created&o=desc`

export interface Day {
  date: string
  count: number
  level: 0 | 1 | 2 | 3 | 4
}

export type PrState = 'open' | 'merged' | 'closed'

export interface PrItem {
  id: number
  title: string
  state: PrState
  repo: string
  number: number
  url: string
  date: string
}

const CELL = 8.5
const GAP = 2
const LABEL_H = 16

const LEVEL_FILL = [
  'var(--wash)',
  'color-mix(in oklch, var(--ink) 45%, transparent)',
  'color-mix(in oklch, var(--ink) 65%, transparent)',
  'color-mix(in oklch, var(--ink) 82%, transparent)',
  'var(--ink)',
]
const LEVEL_R = [1.1, 1.9, 2.6, 3.3, 4.05]

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function useContributions() {
  const [days, setDays] = useState<Day[] | null>(null)
  const [error, setError] = useState(false)

  const load = useCallback(() => {
    const controller = new AbortController()
    setDays(null)
    setError(false)
    fetch(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((data: { contributions: Day[] }) => setDays(data.contributions))
      .catch(() => {
        if (!controller.signal.aborted) setError(true)
      })
    return () => controller.abort()
  }, [])

  useEffect(() => load(), [load])

  const retry = useCallback(() => {
    load()
  }, [load])

  const total = days ? days.reduce((sum, day) => sum + day.count, 0) : null
  return { days, total, loading: days === null && !error, error, retry }
}

interface SearchIssueItem {
  id: number
  title: string
  state: 'open' | 'closed'
  number: number
  html_url: string
  created_at: string
  repository_url: string
  pull_request?: { merged_at: string | null }
}

export function usePullRequests() {
  const [items, setItems] = useState<PrItem[] | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    fetch(
      `https://api.github.com/search/issues?q=is%3Apr+author%3A${USER}&sort=created&order=desc&per_page=10`,
      { signal: controller.signal },
    )
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((data: { items: SearchIssueItem[] }) =>
        setItems(
          data.items.map((item) => ({
            id: item.id,
            title: item.title,
            state: item.pull_request?.merged_at ? 'merged' : item.state,
            repo: item.repository_url.split('/repos/')[1] ?? '',
            number: item.number,
            url: item.html_url,
            date: item.created_at.slice(0, 10),
          })),
        ),
      )
      .catch(() => {
        if (!controller.signal.aborted) setError(true)
      })
    return () => controller.abort()
  }, [])

  return { items, loading: items === null && !error, error }
}

export const PR_STATE: Record<PrState, { ja: string; en: string }> = {
  merged: { ja: '修得', en: 'MERGED' },
  open: { ja: '稽古中', en: 'OPEN' },
  closed: { ja: '仕切り直し', en: 'CLOSED' },
}

export function StateBadge({ state }: { state: PrState }) {
  return (
    <span className={`stBadge stBadge-${state}`}>
      {state === 'closed' ? <span aria-hidden="true">×</span> : null}
      <span lang="ja">{PR_STATE[state].ja}</span>
      {PR_STATE[state].en}
    </span>
  )
}

function stripGeometry(days: Day[]) {
  const firstDay = new Date(`${days[0].date}T00:00:00Z`).getUTCDay()
  const weeks = Math.ceil((days.length + firstDay) / 7)

  const marks: { x: number; label: string }[] = []
  let lastMonth = -1
  for (let i = 0; i < days.length; i++) {
    const month = Number(days[i].date.slice(5, 7)) - 1
    if (month !== lastMonth) {
      marks.push({ x: Math.floor((i + firstDay) / 7), label: MONTHS[month] })
      lastMonth = month
    }
  }
  if (marks.length > 1 && marks[1].x - marks[0].x < 3) marks.shift()

  return { firstDay, weeks, marks }
}

/**
 * Strips scale to the panel width: the svg carries only a viewBox and stretches
 * to 100%, so the year always fills the box edge to edge.
 */
function Strip({ days, cell, gap }: { days: Day[]; cell: number; gap: number }) {
  const pitch = cell + gap
  const scale = cell / CELL
  const { firstDay, weeks, marks } = stripGeometry(days)

  return (
    <svg viewBox={`0 0 ${weeks * pitch - gap} ${LABEL_H + 7 * pitch - gap}`} aria-hidden="true">
      {marks.map((mark) => (
        <text key={`${mark.x}-${mark.label}`} className="ghMonth" x={mark.x * pitch} y={9}>
          {mark.label}
        </text>
      ))}
      {days.map((day, i) => {
        const idx = i + firstDay
        return (
          <circle
            key={day.date}
            className="ghDot"
            style={{ '--seed': SEED_R / LEVEL_R[day.level] } as CSSProperties}
            cx={Math.floor(idx / 7) * pitch + cell / 2}
            cy={LABEL_H + (idx % 7) * pitch + cell / 2}
            r={LEVEL_R[day.level] * scale}
            fill={LEVEL_FILL[day.level]}
          >
            <title>{`${day.date} · ${day.count}`}</title>
          </circle>
        )
      })}
    </svg>
  )
}

const SEED_R = LEVEL_R[0]

function SkeletonStrip({ weeks, cell, gap }: { weeks: number; cell: number; gap: number }) {
  const pitch = cell + gap
  return (
    <svg viewBox={`0 0 ${weeks * pitch - gap} ${LABEL_H + 7 * pitch - gap}`} aria-hidden="true">
      {Array.from({ length: weeks * 7 }, (_, idx) => (
        <circle
          // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton cells never reorder
          key={idx}
          cx={Math.floor(idx / 7) * pitch + cell / 2}
          cy={LABEL_H + (idx % 7) * pitch + cell / 2}
          r={SEED_R * (cell / CELL)}
          fill={LEVEL_FILL[0]}
        />
      ))}
    </svg>
  )
}

/**
 * The waiting state is the record before it happens: the same grid, every day
 * still a seed-sized point. Data arriving only makes the dots grow.
 */
export function HeatmapSkeleton() {
  return (
    <div className="ghGraph ghSkel" aria-hidden="true">
      <div className="ghYear">
        <SkeletonStrip weeks={53} cell={CELL} gap={GAP} />
      </div>
      <div className="ghHalves">
        <SkeletonStrip weeks={26} cell={7.2} gap={1.4} />
        <SkeletonStrip weeks={27} cell={7.2} gap={1.4} />
      </div>
    </div>
  )
}

/**
 * Desktop draws the year as one strip; under 620px the year splits into two
 * stacked half-year strips at a week boundary so all twelve months read
 * without a horizontal gesture. On arrival every day grows from the same
 * seed-sized point to its contribution size — one simultaneous transition,
 * no stagger, no wipe.
 */
export function Heatmap({ days }: { days: Day[] }) {
  const reduced = useReducedMotion()
  const [grown, setGrown] = useState(false)
  const firstDay = new Date(`${days[0].date}T00:00:00Z`).getUTCDay()
  const splitAt = 26 * 7 - firstDay

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => setGrown(true))
    })
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div
      className={`ghGraph ${grown || reduced ? 'ghGrown' : ''}`}
      role="img"
      aria-label="Contribution calendar for the last 365 days"
    >
      <div className="ghYear">
        <Strip days={days} cell={CELL} gap={GAP} />
      </div>
      <div className="ghHalves">
        <Strip days={days.slice(0, splitAt)} cell={7.2} gap={1.4} />
        <Strip days={days.slice(splitAt)} cell={7.2} gap={1.4} />
      </div>
    </div>
  )
}
