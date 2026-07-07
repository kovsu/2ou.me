import { Metadata } from 'next'
import { projects } from '@/.velite'
import { BentoCard } from '@/components/BentoCard'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Personal projects and open source work I maintain.',
  alternates: {
    canonical: '/projects',
  },
  openGraph: {
    title: 'Projects',
    description: 'Personal projects and open source work I maintain.',
    url: '/projects',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Projects',
    description: 'Personal projects and open source work I maintain.',
  },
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
  const sections = [
    {
      title: 'Personal',
      items: projects.filter((project) => project.type === 'personal'),
    },
    {
      title: 'Maintained',
      items: projects.filter((project) => project.type === 'maintainer'),
    },
  ].filter((section) => section.items.length > 0)

  await Promise.all(
    projects.map(async (project) => {
      if (project.github) {
        const data = await fetchGitHubData(project.github)
        githubDataMap.set(project.title, data)
      }
    })
  )

  return (
    <>
      <div className="mx-auto mt-20 w-full max-w-4xl space-y-2">
        {sections.flatMap((section, sectionIndex) => [
          <h2
            key={`${section.title}-title`}
            className={`px-4 pb-4 font-mono text-label-12 uppercase tracking-[0.34em] text-accent ${sectionIndex > 0 ? 'pt-8' : ''}`}
          >
            {section.title}
          </h2>,
          ...section.items.map((project) => {
            const ghData = githubDataMap.get(project.title) || {}
            return (
              <BentoCard
                key={project.title}
                title={project.title}
                link={project.link}
                stars={ghData.stargazers_count}
                language={ghData.language}
                languageColor={
                  ghData.language ? languageColors[ghData.language] : undefined
                }
              />
            )
          }),
        ])}
      </div>

      {projects.length === 0 && (
        <p className="text-copy-16 text-muted-foreground">No projects yet.</p>
      )}

    </>
  )
}
