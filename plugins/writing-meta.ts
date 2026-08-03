import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import type { Plugin } from 'vite'
import { WRITING_DIR, assertDate, assertSlug, isDraft, parseFrontmatter } from './frontmatter'

export function writingMeta(): Plugin {
  const VIRTUAL_ID = 'virtual:writing-meta'
  const RESOLVED_ID = `\0${VIRTUAL_ID}`
  let command: 'build' | 'serve' = 'build'

  const readMeta = () => {
    const entries = []
    for (const name of readdirSync(WRITING_DIR, { recursive: true }).sort()) {
      const file = join(WRITING_DIR, String(name))
      if (!file.endsWith('.mdx') || !statSync(file).isFile()) continue
      const frontmatter = parseFrontmatter(readFileSync(file, 'utf8'))
      if (!frontmatter) continue
      const draft = isDraft(frontmatter, file)
      if (command === 'build' && draft) continue
      assertDate(frontmatter.date, file)
      entries.push({
        ...frontmatter,
        draft,
        slug: assertSlug(file.slice(WRITING_DIR.length + 1).replace(/\.mdx$/, ''), file),
      })
    }
    return entries
  }

  return {
    name: 'writing-meta',
    configResolved(config) {
      command = config.command
    },
    resolveId(id) {
      return id === VIRTUAL_ID ? RESOLVED_ID : null
    },
    load(id) {
      if (id !== RESOLVED_ID) return null
      return `export default ${JSON.stringify(readMeta())}`
    },
    configureServer(server) {
      let snapshot = JSON.stringify(readMeta())
      let timer: ReturnType<typeof setTimeout> | undefined
      const check = (file: string) => {
        if (!file.includes(`/${WRITING_DIR}/`)) return
        clearTimeout(timer)
        timer = setTimeout(() => {
          const next = JSON.stringify(readMeta())
          if (next !== snapshot) {
            snapshot = next
            server.restart()
          }
        }, 150)
      }
      server.watcher.on('change', check)
      server.watcher.on('add', check)
      server.watcher.on('unlink', check)
    },
  }
}
