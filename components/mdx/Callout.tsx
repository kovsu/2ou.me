'use client'

import { ReactNode } from 'react'
import { CarbonIcon, type IconName } from '@/components/icons'
import { cn } from '@/lib/utils'

type CalloutType = 'note' | 'tip' | 'important' | 'warning' | 'caution'

interface CalloutProps {
  type?: CalloutType
  title?: string
  children: ReactNode
}

/*
 * Typed asides. Identity is triple-encoded (icon + label + status hue) so
 * color is never the only signal. A quiet neutral wash groups the content;
 * the status rail carries the semantic hue without turning it into a card.
 */

const calloutIcons: Record<CalloutType, IconName> = {
  note: 'information',
  tip: 'idea',
  important: 'warning-alt',
  warning: 'warning',
  caution: 'close-outline',
}

const calloutColors: Record<CalloutType, string> = {
  note: 'text-accent',
  tip: 'text-status-tip',
  important: 'text-status-important',
  warning: 'text-status-warning',
  caution: 'text-status-caution',
}

const calloutBorders: Record<CalloutType, string> = {
  note: 'border-accent',
  tip: 'border-status-tip',
  important: 'border-status-important',
  warning: 'border-status-warning',
  caution: 'border-status-caution',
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
    <div
      className={cn(
        'not-prose my-5 border-l-2 bg-foreground/[0.03] px-4 py-3',
        calloutBorders[type],
      )}
    >
      <div className="flex h-4 items-center gap-2">
        <span className="grid size-4 shrink-0 place-items-center">
          <CarbonIcon
            name={calloutIcons[type]}
            className={cn('size-3.5 -translate-y-[0.5px]', calloutColors[type])}
          />
        </span>
        <div
          className={cn(
            'flex h-4 items-center font-mono text-label-12 font-medium leading-none uppercase tracking-[0.08em]',
            calloutColors[type],
          )}
        >
          {displayTitle}
        </div>
      </div>
      <div className="mt-2 text-copy-14 text-foreground/80 [&>p]:m-0">
        {children}
      </div>
    </div>
  )
}
