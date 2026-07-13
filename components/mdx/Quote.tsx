import { ReactNode } from 'react'

/*
 * Attributed pull quote: inherits the hairline blockquote styling from
 * prose, plus a mono attribution footer.
 */
export function Quote({
  author,
  role,
  children,
}: {
  author: string
  role?: string
  children: ReactNode
}) {
  return (
    <blockquote>
      {children}
      <footer className="mt-3 text-right font-mono text-label-11 uppercase tracking-[0.08em] text-muted-foreground">
        — {author}
        {role ? ` · ${role}` : ''}
      </footer>
    </blockquote>
  )
}
