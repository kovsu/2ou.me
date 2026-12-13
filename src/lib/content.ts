import type { ComponentType } from 'react'
import type { TOCItemType } from 'fumadocs-core/toc'
import writingMeta from 'virtual:writing-meta'

interface WritingFrontmatter {
  title: string
  description?: string
  cover?: string
  date: string
  tags: string[]
  draft: boolean
  lang: 'en' | 'zh-Hans'
  kind: 'note' | 'tech'
  scenes: boolean
}

interface WorkFrontmatter {
  title: string
  description?: string
  link: string
  github?: string
}

export interface CompiledPost {
  toc: TOCItemType[]
  structuredData: { contents: { content: string }[] }
  // biome-ignore lint/suspicious/noExplicitAny: MDX component map takes arbitrary prop shapes
  default: ComponentType<{ components?: Record<string, ComponentType<any>> }>
}

const CJK = /[㐀-鿿豈-﫿぀-ヿ]/g

export function readingMinutes(text: string) {
  const cjk = text.match(CJK)?.length ?? 0
  const latin = text.replace(CJK, ' ').split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(latin / 225 + cjk / 400))
}

const workMeta = import.meta.glob<WorkFrontmatter | undefined>(
  '../../content/works/**/*.{md,mdx}',
  {
    query: { collection: 'works' },
    eager: true,
    import: 'frontmatter',
  },
)

function slugOf(path: string) {
  return path.replace(/^.*\/content\/(?:writing|works)\//, '').replace(/\.(mdx|md)$/, '')
}

export interface Post extends WritingFrontmatter {
  slug: string
}

export const posts: Post[] = writingMeta
  .map((entry) => ({
    title: entry.title,
    description: entry.description,
    cover: entry.cover,
    date: entry.date,
    tags: entry.tags ?? [],
    draft: entry.draft ?? false,
    scenes: entry.scenes ?? false,
    lang: entry.lang ?? 'en',
    kind: entry.kind ?? 'note',
    slug: entry.slug,
  }))
  .filter((post) => !import.meta.env.PROD || !post.draft)
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

export type Work = WorkFrontmatter & { slug: string }

export const works: Work[] = Object.entries(workMeta).flatMap(([path, frontmatter]) =>
  frontmatter ? [{ ...frontmatter, slug: slugOf(path) }] : [],
)
