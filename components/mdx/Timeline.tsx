import { ReactNode } from 'react'

/*
 * In-article chronology, echoing the site's timeline motif with bare
 * typography: a mono date column, no rails, no cards.
 */

export function Timeline({ children }: { children: ReactNode }) {
  return <div className="not-prose my-8 space-y-6">{children}</div>
}

export function TimelineItem({
  date,
  title,
  children,
}: {
  date: string
  title: string
  children?: ReactNode
}) {
  return (
    <section className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-4">
      <time className="pt-0.5 font-mono text-label-11 uppercase tracking-[0.08em] text-muted-foreground tabular-nums">
        {date}
      </time>
      <div>
        <h4 className="text-copy-16 font-medium text-foreground">{title}</h4>
        {children ? (
          <div className="mt-1 text-copy-14 text-muted-foreground [&>p]:my-1">
            {children}
          </div>
        ) : null}
      </div>
    </section>
  )
}
