import { ReactNode } from 'react'
import { CarbonIcon } from '@/components/icons'

/*
 * Collapsible aside on the native <details> element: zero JS, a clear
 * editorial trigger, and quiet compact copy inside.
 */
export function Details({
  summary,
  children,
}: {
  summary: string
  children: ReactNode
}) {
  return (
    <details className="not-prose group mb-6 mt-3">
      <summary className="flex cursor-pointer list-none items-center gap-2 py-2.5 text-copy-14 font-medium text-foreground/90 transition-colors duration-150 [@media(hover:hover)]:hover:text-foreground [&::-webkit-details-marker]:hidden">
        <CarbonIcon
          name="chevron-right"
          className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-open:rotate-90"
        />
        <span>{summary}</span>
      </summary>
      <div className="pb-2 pl-6 pt-1 text-copy-14 text-muted-foreground [&>p]:my-2">
        {children}
      </div>
    </details>
  )
}
