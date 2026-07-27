import type { ReactNode } from 'react'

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

export function Steps({ children }: { children: ReactNode }) {
  return <div className="steps">{children}</div>
}

export function Step({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <section className="step">
      <h4 className="stitle">{title}</h4>
      {children ? <div className="sbody">{children}</div> : null}
    </section>
  )
}

export function Timeline({ children }: { children: ReactNode }) {
  return <div className="tline">{children}</div>
}

export function TimelineItem({
  date,
  title,
  children,
}: {
  date: string
  title: string
  children?: ReactNode
}) {
  return (
    <section className="titem">
      <time className="tdate">{date}</time>
      <div className="tbody">
        <h4 className="ttitle">{title}</h4>
        {children}
      </div>
    </section>
  )
}

export function Exchange({ children }: { children: ReactNode }) {
  return <div className="xchg">{children}</div>
}

export function ExchangeTurn({ role, children }: { role: string; children: ReactNode }) {
  return (
    <section className="xturn">
      <div className="xrole">{role}</div>
      <div className="xbody">{children}</div>
    </section>
  )
}

export function Details({ summary, children }: { summary: string; children: ReactNode }) {
  return (
    <details className="det">
      <summary>{summary}</summary>
      <div className="dbody">{children}</div>
    </details>
  )
}
