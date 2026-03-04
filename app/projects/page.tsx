import { Metadata } from 'next'
import Link from 'next/link'
import { projects } from '@/.velite'
import { BentoCard } from '@/components/BentoCard'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Work - KonvSuu',
  description: 'Personal projects and open source work I maintain.',
}

interface GitHubData {
  stargazers_count?: number
  language?: string
}

const languageColors: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Vue: '#41b883',
  Rust: '#dea584',
  Go: '#00add8',
  Python: '#3572a5',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Shell: '#89e051',
}

function extractRepo(githubUrl: string): string | null {
  const match = githubUrl.match(/github\.com\/([^/]+\/[^/]+)/)
  return match ? match[1] : null
}

async function fetchGitHubData(githubUrl: string): Promise<GitHubData> {
  const repo = extractRepo(githubUrl)
  if (!repo) return {}

  try {
    const res = await fetch(`https://api.github.com/repos/${repo}`, {
      next: { revalidate: 3600 },
      headers: {
        Accept: 'application/vnd.github.v3+json',
        ...(process.env.GITHUB_TOKEN
          ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
          : {}),
      },
    })

    if (!res.ok) return {}

    const data = await res.json()
    return {
      stargazers_count: data.stargazers_count,
      language: data.language,
    }
  } catch {
    return {}
  }
}

export default async function ProjectsPage() {
  const githubDataMap = new Map<string, GitHubData>()

  await Promise.all(
    projects.map(async (project) => {
      if (project.github) {
        const data = await fetchGitHubData(project.github)
        githubDataMap.set(project.title, data)
      }
    })
  )

  return (
    <main className="min-h-screen px-6 py-24">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <Link
            href="/"
            className={cn(
              'inline-flex items-center gap-2 mb-12',
              'text-sm text-muted-foreground hover:text-foreground',
              'transition-colors duration-200'
            )}
          >
            <span>←</span>
            Home
          </Link>

          <div className="flex items-center gap-4 mb-8">
            <span className="font-mono text-sm text-foreground">002</span>
            <span className="font-mono text-sm text-muted-foreground">/</span>
            <span className="font-mono text-sm text-muted-foreground">PROJECTS</span>
            <div className="flex-1 h-px bg-foreground/10" />
          </div>

          <h1 className="text-4xl font-semibold tracking-tight mb-4">
            PROJECTS
          </h1>
          <p className="text-muted-foreground">
            Personal projects and open source work I maintain.
          </p>
        </div>

        {/* Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project) => {
            const ghData = githubDataMap.get(project.title) || {}
            return (
              <BentoCard
                key={project.title}
                title={project.title}
                description={project.description}
                logo={project.logo}
                link={project.link}
                type={project.type}
                stars={ghData.stargazers_count}
                language={ghData.language}
                languageColor={
                  ghData.language ? languageColors[ghData.language] : undefined
                }
              />
            )
          })}
        </div>

        {projects.length === 0 && (
          <p className="text-muted-foreground">No projects yet.</p>
        )}
      </div>
    </main>
  )
}
