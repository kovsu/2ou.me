'use client'

import { ReactNode } from 'react'
import { Icon } from '@iconify/react'

type CalloutType = 'note' | 'tip' | 'important' | 'warning' | 'caution'

interface CalloutProps {
  type?: CalloutType
  title?: string
  children: ReactNode
}

const calloutIcons: Record<CalloutType, string> = {
  note: 'carbon:information',
  tip: 'carbon:idea',
  important: 'carbon:warning-alt',
  warning: 'carbon:warning',
  caution: 'carbon:close-outline',
}

const calloutTitles: Record<CalloutType, string> = {
  note: 'Note',
  tip: 'Tip',
  important: 'Important',
  warning: 'Warning',
  caution: 'Caution',
}

export function Callout({ type = 'note', title, children }: CalloutProps) {
  const displayTitle = title || calloutTitles[type]

  return (
    <div className="not-prose my-6 border border-border bg-surface p-4">
      <div className="mb-2 flex items-center gap-2 font-mono text-label-12 uppercase text-accent">
        <Icon icon={calloutIcons[type]} className="size-4" aria-hidden />
        <span>{displayTitle}</span>
      </div>
      <div className="text-copy-14 text-foreground/80 [&>p]:my-0">
        {children}
      </div>
    </div>
  )
}
