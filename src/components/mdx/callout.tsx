import { useId } from 'react'
import type { ReactNode } from 'react'

type CalloutType = 'note' | 'tip' | 'important' | 'warning' | 'caution'

const labels: Record<CalloutType, string> = {
  note: 'Note',
  tip: 'Tip',
  important: 'Important',
  warning: 'Warning',
  caution: 'Caution',
}

const marks: Record<CalloutType, string> = {
  note: '注',
  tip: '技',
  important: '要',
  warning: '警',
  caution: '慎',
}

export function Callout({
  type = 'note',
  title,
  children,
}: {
  type?: CalloutType
  title?: string
  children: ReactNode
}) {
  const titleId = useId()

  return (
    <aside className="callout" data-tone={type} aria-labelledby={titleId}>
      <span className="cmark" aria-hidden="true">
        {marks[type]}
      </span>
      <p className="ctitle" id={titleId}>
        {title ?? labels[type]}
      </p>
      <div className="cbody">{children}</div>
    </aside>
  )
}
