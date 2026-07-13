import { ReactNode } from 'react'

/*
 * Tutorial steps: an editorial counter rail and typographic hierarchy.
 * Numbering comes from a CSS counter, so steps can be reordered freely;
 * the final item drops the connecting rail automatically.
 */

export function Steps({ children }: { children: ReactNode }) {
  return (
    <div className="not-prose my-8 space-y-6 [counter-reset:step] [&>section:last-child_.step-rail]:hidden">
      {children}
    </div>
  )
}

export function Step({
  title,
  children,
}: {
  title: string
  children?: ReactNode
}) {
  return (
    <section className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3 [counter-increment:step]">
      <div
        aria-hidden
        className="relative self-stretch text-center font-mono text-label-11 leading-7 tabular-nums text-muted-foreground before:content-[counter(step,decimal-leading-zero)]"
      >
        <span className="step-rail absolute bottom-[-1.5rem] left-1/2 top-7 w-px -translate-x-1/2 bg-foreground/10" />
      </div>
      <div className="min-w-0">
        <h4 className="text-copy-16 font-medium text-foreground">{title}</h4>
        {children ? (
          <div className="mt-1 text-copy-14 text-muted-foreground [&>p]:my-0">
            {children}
          </div>
        ) : null}
      </div>
    </section>
  )
}
