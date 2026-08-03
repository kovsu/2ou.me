import { useState } from 'react'
import type { ReactNode, SyntheticEvent } from 'react'
import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from 'motion/react'

export function Quote({
  author,
  role,
  children,
}: {
  author?: string
  role?: string
  children: ReactNode
}) {
  return (
    <figure className="quote">
      <blockquote>{children}</blockquote>
      {author ? (
        <figcaption>
          {author}
          {role ? <span className="qrole">{role}</span> : null}
        </figcaption>
      ) : null}
    </figure>
  )
}

export function Aside({ children, label = '旁注' }: { children: ReactNode; label?: string }) {
  return (
    <aside className="aside" aria-label={label}>
      <span className="asideMark" aria-hidden="true">
        ※
      </span>
      <div className="asideBody">{children}</div>
    </aside>
  )
}

export function Steps({ children }: { children: ReactNode }) {
  return <ol className="steps">{children}</ol>
}

export function Step({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <li className="step">
      <h4 className="stitle">{title}</h4>
      {children ? <div className="sbody">{children}</div> : null}
    </li>
  )
}

export function Timeline({ children }: { children: ReactNode }) {
  return <ol className="tline">{children}</ol>
}

export function TimelineItem({
  date,
  dateTime,
  title,
  children,
}: {
  date: string
  dateTime?: string
  title: string
  children?: ReactNode
}) {
  return (
    <li className="titem">
      <time className="tdate" dateTime={dateTime}>
        {date}
      </time>
      <div className="tbody">
        <h4 className="ttitle">{title}</h4>
        {children}
      </div>
    </li>
  )
}

export function Exchange({ children }: { children: ReactNode }) {
  return <dl className="xchg">{children}</dl>
}

export function ExchangeTurn({
  speaker,
  role,
  children,
}: {
  speaker?: string
  /** @deprecated Use speaker. Kept so existing MDX does not break. */
  role?: string
  children: ReactNode
}) {
  const name = speaker ?? role ?? ''

  if (import.meta.env.DEV && !name) {
    console.warn('[mdx] <ExchangeTurn> needs a speaker.')
  }

  return (
    <>
      <dt className="xrole">{name}</dt>
      <dd className="xbody">{children}</dd>
    </>
  )
}

export function Details({ summary, children }: { summary: string; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const reducedMotion = useReducedMotion()
  const reveal = useAnimationControls()

  const onToggle = (event: SyntheticEvent<HTMLDetailsElement>) => {
    const nextOpen = event.currentTarget.open
    setOpen(nextOpen)
    if (!nextOpen) return

    if (reducedMotion) {
      reveal.set({ opacity: 1, y: 0 })
      return
    }

    reveal.set({ opacity: 0, y: -6 })
    void reveal.start({
      opacity: 1,
      y: 0,
      transition: { duration: 0.22, ease: [0.16, 1, 0.3, 1] },
    })
  }

  return (
    <details className="det" onToggle={onToggle}>
      <summary>
        <span className="dmark" aria-hidden="true">
          <AnimatePresence initial={false} mode="wait">
            <motion.span
              key={open ? 'close' : 'open'}
              initial={reducedMotion ? false : { opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0, scale: 0.9 }}
              transition={{ duration: reducedMotion ? 0 : 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              {open ? '−' : '+'}
            </motion.span>
          </AnimatePresence>
        </span>
        <span>{summary}</span>
      </summary>
      <motion.div className="dbody" initial={false} animate={reveal}>
        {children}
      </motion.div>
    </details>
  )
}
