import type { ReactNode } from 'react'

type CalloutType = 'note' | 'tip' | 'important' | 'warning' | 'caution'

const tones: Record<CalloutType, 'w' | 'g' | 'p'> = {
  note: 'w',
  important: 'w',
  tip: 'g',
  warning: 'p',
  caution: 'p',
}

const labels: Record<CalloutType, string> = {
  note: 'Note',
  tip: 'Tip',
  important: 'Important',
  warning: 'Warning',
  caution: 'Caution',
}

const marks: Record<'w' | 'g' | 'p', ReactNode> = {
  w: (
    <>
      <path d="M7,1.8 Q6.5,7 7,12.2" />
      <path d="M2.4,4.2 Q7,6.9 11.6,9.8" />
      <path d="M11.6,4.2 Q7,6.9 2.4,9.8" />
    </>
  ),
  g: <path d="M1.9,7.2 Q4.4,9.3 5.8,11.9 Q8.1,6.1 12.3,2.4" />,
  p: (
    <>
      <path d="M7,1.6 Q6.4,5.3 6.9,9.2" />
      <path d="M6.9,12.1 L6.92,12.1" />
    </>
  ),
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
  const tone = tones[type]

  return (
    <aside className="callout" data-tone={tone}>
      <svg className="cmark" viewBox="0 0 14 14" role="img" aria-label={labels[type]}>
        {marks[tone]}
      </svg>
      {title ? <p className="ctitle">{title}</p> : null}
      <div className="cbody">{children}</div>
    </aside>
  )
}
