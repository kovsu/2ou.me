import type { CompiledPost } from './content'

const writingBodies = import.meta.glob<CompiledPost>('../../content/writing/**/*.mdx', {
  query: { collection: 'writing' },
})

function slugOf(path: string) {
  return path.replace(/^.*\/content\/writing\//, '').replace(/\.mdx$/, '')
}

const bodyBySlug = new Map(
  Object.entries(writingBodies).map(([path, load]) => [slugOf(path), load]),
)

export function loadPost(slug: string) {
  return bodyBySlug.get(slug)
}
