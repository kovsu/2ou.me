import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, extname, join, resolve } from 'node:path'
import type { Plugin } from 'vite'
import subsetFont from 'subset-font'

/**
 * Generates a subsetted TrueType font solely for Open Graph image rendering
 * (takumi-js), covering Latin + CJK glyphs used across titles and content.
 * Web UI typography is served by @fontsource-variable/inter and Maple Mono.
 */
const SOURCE = 'fonts-src/ChillRoundGothic_Bold.otf'
const GEIST_SOURCE = 'node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2'
const OG_TARGET = 'src/fonts/og/structural-700.ttf'
const OG_GEIST_TARGET = 'src/fonts/og/geist.ttf'
const STAMP = 'src/fonts/.charset'

const SCAN_DIRS = ['src', 'content']
const SCAN_EXT = new Set(['.ts', '.tsx', '.css', '.md', '.mdx', '.json'])
const SKIP_ENTRIES = new Set(['node_modules', 'routeTree.gen.ts', 'fonts'])

/** Glyphs that must survive even if no source file happens to contain them today. */
const ALWAYS = [
  Array.from({ length: 0x5f }, (_, i) => String.fromCharCode(0x20 + i)).join(''),
  '　、。「」『』〜・…—–‘’“”％＆',
].join('')

function walk(dir: string, out: string[] = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_ENTRIES.has(entry.name)) continue
    const full = join(dir, entry.name)
    if (entry.isDirectory()) walk(full, out)
    else if (SCAN_EXT.has(extname(entry.name))) out.push(full)
  }
  return out
}

function collectCharset(root: string) {
  const chars = new Set(ALWAYS)
  for (const dir of SCAN_DIRS) {
    const abs = resolve(root, dir)
    if (!existsSync(abs)) continue
    for (const file of walk(abs)) {
      for (const ch of readFileSync(file, 'utf8')) {
        if ((ch.codePointAt(0) ?? 0) > 0x1f) chars.add(ch)
      }
    }
  }
  return [...chars].sort().join('')
}

export function subsetFonts(): Plugin {
  const root = process.cwd()

  async function generate(force = false) {
    const text = collectCharset(root)
    const stamp = resolve(root, STAMP)
    const sourceBytes = readFileSync(resolve(root, SOURCE))
    const geistBytes = readFileSync(resolve(root, GEIST_SOURCE))
    const digest = createHash('sha256')
      .update(text)
      .update(sourceBytes)
      .update(geistBytes)
      .digest('hex')
    const targetPath = resolve(root, OG_TARGET)
    const geistTargetPath = resolve(root, OG_GEIST_TARGET)

    if (
      !force &&
      existsSync(targetPath) &&
      existsSync(geistTargetPath) &&
      existsSync(stamp) &&
      readFileSync(stamp, 'utf8') === digest
    ) {
      return null
    }

    const ttf = await subsetFont(sourceBytes, text, { targetFormat: 'truetype' })
    const geistTtf = await subsetFont(geistBytes, text, { targetFormat: 'truetype' })
    mkdirSync(dirname(targetPath), { recursive: true })
    writeFileSync(targetPath, ttf)
    writeFileSync(geistTargetPath, geistTtf)
    mkdirSync(dirname(stamp), { recursive: true })
    writeFileSync(stamp, digest)

    return `og/geist.ttf ${(geistTtf.byteLength / 1024).toFixed(0)}KB, og/structural-700.ttf ${(ttf.byteLength / 1024).toFixed(0)}KB (${[...new Set(text)].length} glyphs)`
  }

  return {
    name: 'subset-fonts',
    enforce: 'pre',

    async buildStart() {
      const result = await generate()
      if (result) this.info(result)
    },

    configureServer(server) {
      let timer: ReturnType<typeof setTimeout> | undefined
      const rebuild = (file: string) => {
        if (!SCAN_EXT.has(extname(file))) return
        if (!SCAN_DIRS.some((dir) => file.includes(`${resolve(root, dir)}/`))) return
        clearTimeout(timer)
        timer = setTimeout(() => {
          generate()
            .then((result) => {
              if (!result) return
              server.config.logger.info(`  [subset-fonts] regenerated: ${result}`)
            })
            .catch((error) => server.config.logger.error(`  [subset-fonts] ${error}`))
        }, 200)
      }
      server.watcher.on('change', rebuild)
      server.watcher.on('add', rebuild)
      server.watcher.on('unlink', rebuild)
    },
  }
}
