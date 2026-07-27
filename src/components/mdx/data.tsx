import type { ReactNode } from 'react'

export function Stats({ children }: { children: ReactNode }) {
  return <div className="stats">{children}</div>
}

export function Stat({ value, label, detail }: { value: string; label: string; detail?: string }) {
  return (
    <div className="stat">
      <div className="sval">{value}</div>
      <div className="slabel">{label}</div>
      {detail ? <div className="sdetail">{detail}</div> : null}
    </div>
  )
}

interface BarItem {
  label: string
  value: number
  display?: string
  highlight?: boolean
}

export function BarChart({ items, max, unit }: { items: BarItem[]; max?: number; unit?: string }) {
  const ceiling = max ?? Math.max(...items.map((item) => item.value))

  return (
    <div className="bars">
      {items.map((item) => (
        <div className="bar" key={item.label} data-on={item.highlight ? '' : undefined}>
          <div className="blabel">{item.label}</div>
          <div className="btrack">
            <div
              className="bfill"
              style={{
                width: `${Math.max(0, Math.min(100, (item.value / ceiling) * 100))}%`,
              }}
            />
          </div>
          <div className="bvalue">{item.display ?? `${item.value}${unit ?? ''}`}</div>
        </div>
      ))}
    </div>
  )
}
