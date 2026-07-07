'use client'

import { Icon } from '@iconify/react'

interface LinkCardProps {
  href: string
  title: string
  description?: string
}

export function LinkCard({ href, title, description }: LinkCardProps) {
  const domain = new URL(href).hostname.replace('www.', '')

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="not-prose group my-6 flex items-center justify-between gap-4 border border-border bg-surface p-5 transition-colors duration-150 [@media(hover:hover)]:hover:border-accent/40"
    >
      <div className="min-w-0 flex-1">
        <div className="mb-1 flex items-center gap-2">
          <Icon icon="carbon:link" className="size-4 shrink-0 text-muted-foreground" aria-hidden />
          <span className="truncate text-copy-16 font-medium text-foreground transition-colors duration-150 [@media(hover:hover)]:group-hover:text-accent">
            {title}
          </span>
        </div>
        {description && (
          <p className="truncate pl-6 text-copy-14 text-muted-foreground">
            {description}
          </p>
        )}
      </div>
      <div className="flex shrink-0 items-center gap-2 font-mono text-label-11 text-muted-foreground">
        <span>{domain}</span>
        <Icon icon="carbon:arrow-up-right" className="size-3.5" aria-hidden />
      </div>
    </a>
  )
}
