import type { ReactNode } from 'react'

function Ref({ kind, href, label }: { kind: string; href: string; label: ReactNode }) {
  return (
    <p className="refline">
      {kind} ·{' '}
      <a className="u" href={href} target="_blank" rel="noopener noreferrer">
        {label} ↗
      </a>
    </p>
  )
}

export function GitHubCard({ repo }: { repo: string }) {
  return <Ref kind="Ref" href={`https://github.com/${repo}`} label={repo} />
}

export function LinkCard({
  href,
  title,
  description,
}: {
  href: string
  title: string
  description?: string
}) {
  const domain = href
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .split('/')[0]

  return (
    <div className="linkref">
      <Ref kind={domain} href={href} label={title} />
      {description ? <p className="refnote">{description}</p> : null}
    </div>
  )
}
