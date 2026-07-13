/*
 * Data furniture. Stat tiles and bar rows follow the instrument rules:
 * numbers wear JetBrains Mono with tabular figures, identity lives in text
 * labels (never in color), and magnitude is encoded by length. Bars are a
 * single neutral series; accent marks at most one emphasized row. No grid,
 * no axes, no tooltips: every value is directly labeled.
 */

import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function Stats({ children }: { children: ReactNode }) {
  return (
    <div className="not-prose my-8 flex flex-wrap justify-center gap-x-12 gap-y-6">
      {children}
    </div>
  )
}

export function Stat({
  value,
  label,
  detail,
}: {
  value: string
  label: string
  detail?: string
}) {
  return (
    <div>
      <div className="font-mono text-[28px] leading-[34px] tabular-nums text-foreground">
        {value}
      </div>
      <div className="mt-1 font-mono text-label-11 uppercase tracking-[0.08em] text-muted-foreground">
        {label}
      </div>
      {detail ? (
        <div className="mt-1 text-copy-13 text-muted-foreground">{detail}</div>
      ) : null}
    </div>
  )
}

interface BarItem {
  label: string
  value: number
  /** Text shown at the row end; defaults to the raw value. */
  display?: string
  highlight?: boolean
}

export function BarChart({
  items,
  max,
  unit,
}: {
  items: BarItem[]
  max?: number
  unit?: string
}) {
  const ceiling = max ?? Math.max(...items.map((item) => item.value))

  return (
    <div className="not-prose my-8 space-y-3">
      {items.map((item) => (
        <div
          key={item.label}
          className="grid grid-cols-[7rem_minmax(0,1fr)_4.5rem] items-center gap-x-4"
        >
          <div className="truncate text-copy-13 text-muted-foreground">
            {item.label}
          </div>
          <div className="h-2">
            <div
              style={{ width: `${Math.max(0, Math.min(100, (item.value / ceiling) * 100))}%` }}
              className={cn(
                'h-full rounded-[4px]',
                item.highlight ? 'bg-accent/70' : 'bg-foreground/25',
              )}
            />
          </div>
          <div className="text-right font-mono text-label-12 tabular-nums text-foreground">
            {item.display ?? `${item.value}${unit ?? ''}`}
          </div>
        </div>
      ))}
    </div>
  )
}
