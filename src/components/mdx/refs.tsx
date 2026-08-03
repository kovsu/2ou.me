import type { ReactNode } from 'react'

export function ReferenceList({
  children,
  label = '参考资料',
}: {
  children: ReactNode
  label?: string
}) {
  return (
    <ol className="references" aria-label={label}>
      {children}
    </ol>
  )
}

export function ReferenceEntry({
  href,
  source,
  title,
  description,
}: {
  href: string
  source: string
  title: ReactNode
  description?: ReactNode
}) {
  return (
    <li className="linkref">
      <a
        className="refentry refline u"
        href={href}
        target="_blank"
        rel="external noopener noreferrer"
      >
        <span className="refsource">{source}</span>
        <span className="reftitle">{title}</span>
        {description ? <span className="refnote">{description}</span> : null}
        <span className="refexternal">
          <span aria-hidden="true">↗</span>
          <span className="sr-only">在新窗口打开</span>
        </span>
      </a>
    </li>
  )
}

export function GitHubCard({ repo, description }: { repo: string; description?: ReactNode }) {
  return (
    <ReferenceEntry
      href={`https://github.com/${repo}`}
      source="GitHub"
      title={repo}
      description={description}
    />
  )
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

  return <ReferenceEntry href={href} source={domain} title={title} description={description} />
}
