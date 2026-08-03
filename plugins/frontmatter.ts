import matter from 'gray-matter'

export const WRITING_DIR = 'content/writing'

/** One URL path segment: lowercase alphanumerics joined by single hyphens. */
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export function parseFrontmatter(src: string) {
  try {
    const { data } = matter(src)
    if (Object.keys(data).length === 0) return null
    for (const [key, value] of Object.entries(data)) {
      if (value instanceof Date) data[key] = value.toISOString().slice(0, 10)
    }
    return data as Record<string, unknown>
  } catch {
    return null
  }
}

/**
 * Only a real boolean `true` hides a post. Anything else — `"false"`, `"true"`,
 * `0`, `null` — is a typo that would otherwise silently drop the post from the
 * build, so it fails loudly instead.
 */
export function isDraft(frontmatter: Record<string, unknown>, file = 'frontmatter') {
  if (!('draft' in frontmatter)) return false
  const draft = frontmatter.draft
  if (typeof draft !== 'boolean') {
    throw new Error(
      `${file}: "draft" must be a boolean, received ${JSON.stringify(draft)} (${typeof draft}). ` +
        'Quoted values are strings and would silently hide the post — use `draft: true` or `draft: false`.',
    )
  }
  return draft
}

/**
 * `posts` is built from this plugin's virtual module, not from the fumadocs
 * collection, so the zod schema never sees these values. Validate here too or
 * an invalid date reaches sort order, RSS pubDate and JSON-LD as Invalid Date.
 */
export function assertDate(value: unknown, file: string) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new Error(
      `${file}: "date" must be a YYYY-MM-DD string, received ${JSON.stringify(value)}.`,
    )
  }
  const parsed = new Date(`${value}T00:00:00Z`)
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value) {
    throw new Error(`${file}: "date" ${value} is not a real calendar date.`)
  }
  return value
}

/**
 * The writing route is `/writing/$slug` — a single path segment. Nested files
 * and unsafe characters produce URLs the router cannot match, so they are
 * rejected at build time rather than shipped as broken links.
 */
export function assertSlug(slug: string, file: string) {
  if (slug.includes('/')) {
    throw new Error(
      `${file}: nested post directories are not supported — /writing/$slug is a single segment. ` +
        `Move it to ${WRITING_DIR}/${slug.split('/').pop()}.mdx.`,
    )
  }
  if (!SLUG_PATTERN.test(slug)) {
    throw new Error(
      `${file}: "${slug}" is not a usable slug. Use lowercase letters, digits and single hyphens ` +
        '(e.g. 2026-07-16-south-korean) so the URL needs no escaping.',
    )
  }
  return slug
}
