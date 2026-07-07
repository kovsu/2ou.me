'use client'

import { useEffect, useState } from 'react'
import { Icon } from '@iconify/react'

interface GitHubCardProps {
  repo: string
}

interface RepoData {
  full_name: string
  description: string
  stargazers_count: number
  forks_count: number
  language: string
  html_url: string
}

const languageColors: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Python: '#3572A5',
  Rust: '#dea584',
  Go: '#00ADD8',
  Vue: '#41b883',
  CSS: '#563d7c',
  HTML: '#e34c26',
}

export function GitHubCard({ repo }: GitHubCardProps) {
  const [data, setData] = useState<RepoData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`https://api.github.com/repos/${repo}`)
      .then((res) => res.ok ? res.json() : null)
      .then((data) => {
        setData(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [repo])

  if (loading) {
    return (
      <div className="not-prose my-6 border border-border bg-surface p-5" aria-busy="true">
        <div className="animate-pulse space-y-3">
          <div className="h-4 w-1/3 bg-border" />
          <div className="h-3 w-2/3 bg-border" />
        </div>
      </div>
    )
  }

  if (!data) {
    return (
      <a
        href={`https://github.com/${repo}`}
        target="_blank"
        rel="noopener noreferrer"
        className="not-prose my-6 block border border-border bg-surface p-5 transition-colors duration-150 [@media(hover:hover)]:hover:border-accent/40"
      >
        <span className="font-mono text-label-12 text-muted-foreground">{repo}</span>
      </a>
    )
  }

  return (
    <a
      href={data.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="not-prose group my-6 block border border-border bg-surface p-5 transition-colors duration-150 [@media(hover:hover)]:hover:border-accent/40"
    >
      <div className="mb-2 flex items-center gap-2">
        <Icon icon="octicon:repo-16" className="size-4 shrink-0 text-muted-foreground" aria-hidden />
        <span className="truncate text-copy-16 font-medium text-foreground transition-colors duration-150 [@media(hover:hover)]:group-hover:text-accent">
          {data.full_name}
        </span>
      </div>
      {data.description && (
        <p className="mb-4 line-clamp-2 text-copy-14 text-muted-foreground">
          {data.description}
        </p>
      )}
      <div className="flex items-center gap-4 font-mono text-label-11 text-muted-foreground">
        {data.language && (
          <span className="flex items-center gap-1.5">
            <span 
              className="size-2 rounded-full"
              style={{ backgroundColor: languageColors[data.language] || '#6e7681' }}
            />
            {data.language}
          </span>
        )}
        <span className="flex items-center gap-1">
          <Icon icon="carbon:star" className="size-3.5" aria-hidden />
          {data.stargazers_count.toLocaleString()}
        </span>
        <span className="flex items-center gap-1">
          <Icon icon="carbon:branch" className="size-3.5" aria-hidden />
          {data.forks_count.toLocaleString()}
        </span>
      </div>
    </a>
  )
}
