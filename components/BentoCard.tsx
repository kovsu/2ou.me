'use client'

import Image from 'next/image'
import { Icon } from '@iconify/react'
import { cn } from '@/lib/utils'

interface BentoCardProps {
  title: string
  description: string
  logo: string
  link: string
  type?: 'personal' | 'maintainer'
  stars?: number
  language?: string
  languageColor?: string
}

export function BentoCard({
  title,
  description,
  logo,
  link,
  type,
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
        'flex flex-col p-6 border border-foreground/10 bg-background',
        'hover:border-foreground/20',
        'transition-all duration-300 group'
      )}
    >
      <div className="flex items-start gap-4 flex-1">
        <Image
          src={logo}
          alt={title}
          width={48}
          height={48}
          className={cn(
            'w-12 h-12 object-contain',
            'grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100',
            'transition-all duration-300'
          )}
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold mb-2">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>

      <div className={cn(
        'flex items-center gap-4 mt-4 pt-4 border-t border-foreground/5',
        'text-xs text-muted-foreground font-mono h-6'
      )}>
        {language && (
          <span className="flex items-center gap-1.5">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: languageColor || '#888' }}
            />
            {language}
          </span>
        )}
        {stars !== undefined && (
          <span className="flex items-center gap-1">
            <Icon icon="carbon:star" className="w-3.5 h-3.5" />
            {stars.toLocaleString()}
          </span>
        )}
        {type && (
          <span className="ml-auto">
            {type === 'personal' ? 'personal' : 'maintainer'}
          </span>
        )}
      </div>
    </a>
  )
}
