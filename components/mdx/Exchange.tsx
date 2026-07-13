import { ReactNode } from 'react'

/*
 * Prompt/response samples: bare typography with a mono instrument column
 * for turn labels. Grouping comes from spacing, not frames.
 */

export function Exchange({ children }: { children: ReactNode }) {
  return (
    <div className="not-prose my-8 space-y-5">
      {children}
    </div>
  )
}

export function ExchangeTurn({
  role,
  children,
}: {
  role: string
  children: ReactNode
}) {
  return (
    <section className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-4">
      <div className="pt-0.5 font-mono text-label-11 uppercase tracking-[0.08em] text-muted-foreground">
        {role}
      </div>
      <div className="text-copy-14 text-foreground/85 [&>p]:my-1">{children}</div>
    </section>
  )
}
