import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, extname, join, resolve } from 'node:path'
import type { Plugin } from 'vite'
import subsetFont from 'subset-font'

/**
 * One typeface carries the whole site: Chill Round Gothic at four real
 * weights. Hierarchy comes from weight, size, tracking and inversion — never
 * from switching families. Maple Mono survives only inside code containers
 * and ships from its npm package.
 */
const CHILL: Record<number, string> = {
  400: 'Regular',
  500: 'Medium',
  700: 'Bold',
  900: 'Heavy',
}

const FAMILIES = [
  {
    out: 'structural',
    weights: [400, 500, 700, 900],
    og: [700, 900],
    source: (weight: number) => `fonts-src/ChillRoundGothic_${CHILL[weight]}.otf`,
  },
] as const
const OUT = (family: string, weight: number) => `src/fonts/${family}-${weight}.woff2`
const STAMP = 'src/fonts/.charset'

const SCAN_DIRS = ['src', 'content']
const SCAN_EXT = new Set(['.ts', '.tsx', '.css', '.md', '.mdx', '.json'])
const SKIP_ENTRIES = new Set(['node_modules', 'routeTree.gen.ts', 'fonts'])

/** Glyphs that must survive even if no source file happens to contain them today. */
const ALWAYS = [
  Array.from({ length: 0x5f }, (_, i) => String.fromCharCode(0x20 + i)).join(''),
  '　、。「」『』〜・…—–‘’“”％＆',
  '一二三四五六七八九十百千万第話編章巻完',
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
    const digestSource = createHash('sha256').update(text)
    for (const family of FAMILIES) {
      for (const weight of family.weights) {
        digestSource.update(readFileSync(resolve(root, family.source(weight))))
      }
    }
    const digest = digestSource.digest('hex')
    const outputsExist = FAMILIES.every(
      (f) =>
        f.weights.every((w) => existsSync(resolve(root, OUT(f.out, w)))) &&
        f.og.every((w) => existsSync(resolve(root, `src/fonts/og/${f.out}-${w}.ttf`))),
    )

    if (!force && outputsExist && existsSync(stamp) && readFileSync(stamp, 'utf8') === digest) {
      return null
    }

    const sizes: string[] = []
    for (const family of FAMILIES) {
      for (const weight of family.weights) {
        const source = readFileSync(resolve(root, family.source(weight)))
        const target = resolve(root, OUT(family.out, weight))
        const subset = await subsetFont(source, text, { targetFormat: 'woff2' })
        mkdirSync(dirname(target), { recursive: true })
        writeFileSync(target, subset)
        sizes.push(`${family.out}-${weight} ${(subset.byteLength / 1024).toFixed(0)}KB`)
        if ((family.og as readonly number[]).includes(weight)) {
          // The OG renderer reads raw font bytes and does not speak WOFF2.
          const ttf = await subsetFont(source, text, { targetFormat: 'truetype' })
          const ogTarget = resolve(root, `src/fonts/og/${family.out}-${weight}.ttf`)
          mkdirSync(dirname(ogTarget), { recursive: true })
          writeFileSync(ogTarget, ttf)
        }
      }
    }
    mkdirSync(dirname(stamp), { recursive: true })
    writeFileSync(stamp, digest)

    return `${sizes.join(', ')} (${[...new Set(text)].length} glyphs)`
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
              // The file changed underneath a URL the page already resolved, so
              // nothing short of a document reload picks up the new glyphs —
              // without this a newly typed character silently renders in the
              // fallback face until someone refreshes by hand.
              server.hot.send({ type: 'full-reload', path: '*' })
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
