import { readFileSync } from 'node:fs'
import type { Plugin } from 'vite'
import { WRITING_DIR, isDraft, parseFrontmatter } from './frontmatter'

export function stripDrafts(): Plugin {
  return {
    name: 'strip-drafts',
    apply: 'build',
    enforce: 'pre',
    load(id) {
      const file = id.split('?')[0]
      if (!file.includes(`/${WRITING_DIR}/`) || !file.endsWith('.mdx')) return null
      const frontmatter = parseFrontmatter(readFileSync(file, 'utf8'))
      if (frontmatter && isDraft(frontmatter, file)) {
        return '---\ntitle: draft\ndate: 2000-01-01\ndraft: true\n---\n'
      }
      return null
    },
  }
}
