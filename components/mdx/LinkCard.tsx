'use client'

import { CarbonIcon } from '@/components/icons'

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
      className="not-prose group my-6 block rounded-surface bg-surface p-4 transition-colors duration-150 [@media(hover:hover)]:hover:bg-muted"
    >
      <div className="flex h-4 items-center gap-2 font-mono text-label-11 text-muted-foreground">
        <CarbonIcon name="link" className="size-3.5 shrink-0" />
        <span className="min-w-0 flex-1 truncate">{domain}</span>
        <CarbonIcon
          name="arrow-up-right"
          className="size-3.5 shrink-0 transition-[color,transform] duration-150 [@media(hover:hover)]:group-hover:-translate-y-0.5 [@media(hover:hover)]:group-hover:translate-x-0.5 [@media(hover:hover)]:group-hover:text-foreground"
        />
      </div>
      <span className="mt-3 block truncate text-copy-16 font-medium text-foreground transition-colors duration-150 [@media(hover:hover)]:group-hover:text-accent">
        {title}
      </span>
      {description && (
        <p className="mt-1 line-clamp-2 text-copy-14 text-muted-foreground">
          {description}
        </p>
      )}
    </a>
  )
}
