'use client'

import { Children, ReactNode, useState } from 'react'
import { cn } from '@/lib/utils'

/*
 * Tabbed code blocks (e.g. pnpm/npm variants). The tab row is code-block
 * chrome, not a separate pill control. Hidden panels stay in the DOM so all
 * variants remain indexable and copyable.
 */
export function CodeTabs({
  labels,
  children,
}: {
  labels: string[]
  children: ReactNode
}) {
  const [active, setActive] = useState(0)
  const panels = Children.toArray(children).filter(
    (child) => typeof child !== 'string' || child.trim() !== '',
  )

  return (
    <div className="not-prose relative my-6 overflow-hidden rounded-surface border border-border bg-[oklch(0.14_0.004_250)]">
      <div className="border-b border-border pr-12">
        <div
          role="tablist"
          className="flex min-h-10 flex-nowrap items-stretch overflow-x-auto px-2"
        >
          {labels.map((label, index) => (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={index === active}
              onClick={() => setActive(index)}
              className={cn(
                'relative min-h-10 shrink-0 px-3 text-control-13 font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-accent/70',
                index === active
                  ? 'text-foreground'
                  : 'text-muted-foreground [@media(hover:hover)]:hover:text-foreground',
              )}
            >
              {label}
              <span
                aria-hidden
                className={cn(
                  'absolute inset-x-2 bottom-0 z-10 h-0.5 rounded-full',
                  index === active ? 'bg-accent' : 'bg-transparent',
                )}
              />
            </button>
          ))}
        </div>
      </div>
      {panels.map((panel, index) => (
        <div
          key={index}
          hidden={index !== active}
          className="[&_.code-block-header]:!absolute [&_.code-block-header]:right-0 [&_.code-block-header]:top-0 [&_.code-block-header]:z-20 [&_.code-block-header]:!h-10 [&_.code-block-header]:!border-0 [&_.code-block-header]:!px-2 [&_.code-block-title]:hidden [&_.code-window-controls]:hidden [&_figure]:!static [&_figure]:!m-0 [&_figure]:!overflow-visible [&_figure]:!rounded-none [&_figure]:!border-0 [&_figure]:!bg-transparent [&_figure_pre]:!py-5"
        >
          {panel}
        </div>
      ))}
    </div>
  )
}
