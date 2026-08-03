import type { ReactNode } from 'react'

export function Stats({ children }: { children: ReactNode }) {
  return <dl className="stats">{children}</dl>
}

export function Stat({
  value,
  label,
  detail,
  unit,
  featured,
}: {
  value: string
  label: string
  detail?: string
  unit?: string
  featured?: boolean
}) {
  return (
    <div className="stat" data-featured={featured ? '' : undefined}>
      <dt className="slabel">{label}</dt>
      <dd className="sval">
        {value}
        {unit ? <span className="sunit">{unit}</span> : null}
      </dd>
      {detail ? <dd className="sdetail">{detail}</dd> : null}
    </div>
  )
}

export interface BarItem {
  label: string
  value: number
  display?: string
  highlight?: boolean
}

export function BarChart({
  items,
  max,
  unit,
  caption,
}: {
  items: BarItem[]
  max?: number
  unit?: string
  caption?: ReactNode
}) {
  const naturalMax = Math.max(
    0,
    ...items.map((item) => (Number.isFinite(item.value) ? item.value : 0)),
  )
  const hasValidMax = typeof max === 'number' && Number.isFinite(max) && max > 0
  const ceiling = hasValidMax ? max : naturalMax || 1

  return (
    <figure className="bars">
      {caption ? <figcaption className="bcaption">{caption}</figcaption> : null}
      <div className="barlist">
        {items.map((item) => {
          const value = Number.isFinite(item.value) ? item.value : 0
          const chartValue = Math.max(0, Math.min(ceiling, value))
          const valueText = item.display ?? `${item.value}${unit ?? ''}`

          return (
            <div
              className="bar"
              key={`${item.label}:${item.value}:${item.display ?? ''}`}
              data-on={item.highlight ? '' : undefined}
            >
              <div className="blabel" aria-hidden="true">
                {item.label}
              </div>
              <div className="btrack">
                <meter
                  className="bmeter sr-only"
                  aria-label={item.label}
                  aria-valuetext={valueText}
                  min={0}
                  max={ceiling}
                  value={chartValue}
                >
                  {valueText}
                </meter>
                <div
                  className="bfill"
                  aria-hidden="true"
                  style={{
                    width: `${(chartValue / ceiling) * 100}%`,
                  }}
                />
              </div>
              <div className="bvalue" aria-hidden="true">
                {valueText}
              </div>
            </div>
          )
        })}
      </div>
    </figure>
  )
}
