import { CarbonIcon } from '@/components/icons'

interface GitHubCardProps {
  repo: string
}

export function GitHubCard({ repo }: GitHubCardProps) {
  return (
    <a
      href={`https://github.com/${repo}`}
      target="_blank"
      rel="noopener noreferrer"
      className="not-prose group my-6 block rounded-surface bg-surface p-4 transition-colors duration-150 [@media(hover:hover)]:hover:bg-muted"
    >
      <span className="flex h-4 items-center gap-2 font-mono text-label-11 text-muted-foreground">
        <CarbonIcon name="logo-github" className="size-3.5 shrink-0" />
        <span className="min-w-0 flex-1 truncate">
          <span className="uppercase tracking-[0.08em]">Repository</span>
          <span aria-hidden> · </span>
          github.com
        </span>
        <CarbonIcon
          name="arrow-up-right"
          className="size-3.5 shrink-0 transition-[color,transform] duration-150 [@media(hover:hover)]:group-hover:-translate-y-0.5 [@media(hover:hover)]:group-hover:translate-x-0.5 [@media(hover:hover)]:group-hover:text-foreground"
        />
      </span>
      <span className="mt-3 block truncate text-copy-16 font-medium text-foreground transition-colors duration-150 [@media(hover:hover)]:group-hover:text-accent">
        {repo}
      </span>
    </a>
  )
}
