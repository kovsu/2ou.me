'use client'

import { Icon } from '@iconify/react'
import { cn } from '@/lib/utils'

interface BentoCardProps {
  title: string
  link: string
  stars?: number
  language?: string
  languageColor?: string
}

export function BentoCard({
  title,
  link,
  stars,
  language,
  languageColor,
}: BentoCardProps) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'group flex min-h-16 flex-col gap-2 rounded-2xl px-4 py-4 md:flex-row md:items-center md:gap-4',
        'transition-[background-color,color] duration-150',
        '[@media(hover:hover)]:hover:bg-foreground/5',
      )}
    >
      <span className="min-w-0 text-copy-18 font-medium text-foreground">
        {title}
      </span>

      <span className="hidden h-px min-w-8 flex-1 bg-foreground/10 md:block" />

      <span className="flex shrink-0 items-center gap-3 font-mono text-label-11 text-muted-foreground">
        {language && (
          <span className="flex items-center gap-1.5">
            <span
              className="size-2 rounded-full"
              style={{ backgroundColor: languageColor || '#888' }}
            />
            {language}
          </span>
        )}
        {stars !== undefined && (
          <span className="flex items-center gap-1">
            <Icon icon="carbon:star" className="size-3.5" />
            {stars.toLocaleString()}
          </span>
        )}
      </span>
    </a>
  )
}
