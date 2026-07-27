import type { ComponentType } from 'react'
import type { TOCItemType } from 'fumadocs-core/toc'

interface WritingFrontmatter {
  title: string
  description?: string
  date: string
  tags: string[]
  draft: boolean
  lang: 'en' | 'zh-Hans'
  kind: 'note' | 'tech'
}

interface ProjectFrontmatter {
  title: string
  description?: string
  link: string
  github?: string
  type: 'personal' | 'member' | 'outside-collaborator'
}

interface CompiledMDX<F> {
  frontmatter: F
  toc: TOCItemType[]
  structuredData: { contents: { content: string }[] }
  // biome-ignore lint/suspicious/noExplicitAny: MDX component map takes arbitrary prop shapes
  default: ComponentType<{ components?: Record<string, ComponentType<any>> }>
}

const CJK = /[\u3400-\u9fff\uf900-\ufaff\u3040-\u30ff]/g

function readingMinutes(text: string) {
  const cjk = text.match(CJK)?.length ?? 0
  const latin = text.replace(CJK, ' ').split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(latin / 225 + cjk / 400))
}

const writingModules = import.meta.glob<CompiledMDX<WritingFrontmatter>>(
  '../../content/writing/**/*.mdx',
  { query: { collection: 'writing' }, eager: true },
)
const projectModules = import.meta.glob<CompiledMDX<ProjectFrontmatter>>(
  '../../content/projects/**/*.{md,mdx}',
  { query: { collection: 'projects' }, eager: true },
)

function slugOf(path: string) {
  return path.replace(/^.*\/content\/(?:writing|projects)\//, '').replace(/\.(mdx|md)$/, '')
}

interface Post extends WritingFrontmatter {
  slug: string
  toc: TOCItemType[]
  minutes: number
  body: CompiledMDX<WritingFrontmatter>['default']
}

export const posts: Post[] = Object.entries(writingModules)
  .map(([path, mod]) => {
    const text = mod.structuredData.contents.map((node) => node.content).join(' ')
    return {
      ...mod.frontmatter,
      slug: slugOf(path),
      toc: mod.toc,
      minutes: readingMinutes(text),
      body: mod.default,
    }
  })
  .filter((post) => !import.meta.env.PROD || !post.draft)
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

interface Project extends ProjectFrontmatter {
  slug: string
}

export const projects: Project[] = Object.entries(projectModules).map(([path, mod]) => ({
  ...mod.frontmatter,
  slug: slugOf(path),
}))
