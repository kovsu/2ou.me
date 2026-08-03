import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import type { Plugin } from 'vite'

const PUBLIC_DIR = 'public'
const EXT = /\.(png|jpe?g|gif|webp|avif|svg)$/i

export type ImageSize = [width: number, height: number]

function png(buf: Buffer): ImageSize | null {
  if (buf.readUInt32BE(0) !== 0x89504e47) return null
  return [buf.readUInt32BE(16), buf.readUInt32BE(20)]
}

function gif(buf: Buffer): ImageSize | null {
  if (buf.toString('latin1', 0, 3) !== 'GIF') return null
  return [buf.readUInt16LE(6), buf.readUInt16LE(8)]
}

function jpeg(buf: Buffer): ImageSize | null {
  if (buf.readUInt16BE(0) !== 0xffd8) return null
  let i = 2
  while (i < buf.length - 9) {
    if (buf[i] !== 0xff) {
      i++
      continue
    }
    const marker = buf[i + 1]
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      i += 2
      continue
    }
    const len = buf.readUInt16BE(i + 2)
    // SOF0..SOF15, excluding the DHT/JPG/DAC markers interleaved in that range.
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return [buf.readUInt16BE(i + 7), buf.readUInt16BE(i + 5)]
    }
    i += 2 + len
  }
  return null
}

function webp(buf: Buffer): ImageSize | null {
  if (buf.toString('latin1', 0, 4) !== 'RIFF' || buf.toString('latin1', 8, 12) !== 'WEBP') {
    return null
  }
  const chunk = buf.toString('latin1', 12, 16)
  if (chunk === 'VP8X')
    return [(buf.readUIntLE(24, 3) & 0xffffff) + 1, (buf.readUIntLE(27, 3) & 0xffffff) + 1]
  if (chunk === 'VP8L') {
    const bits = buf.readUInt32LE(21)
    return [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1]
  }
  if (chunk === 'VP8 ') return [buf.readUInt16LE(26) & 0x3fff, buf.readUInt16LE(28) & 0x3fff]
  return null
}

function svg(buf: Buffer): ImageSize | null {
  const head = buf.toString('utf8', 0, 4096)
  const box = head.match(/viewBox\s*=\s*["']\s*[\d.-]+[\s,]+[\d.-]+[\s,]+([\d.]+)[\s,]+([\d.]+)/)
  if (box) return [Math.round(Number(box[1])), Math.round(Number(box[2]))]
  const w = head.match(/\bwidth\s*=\s*["']([\d.]+)/)
  const h = head.match(/\bheight\s*=\s*["']([\d.]+)/)
  if (w && h) return [Math.round(Number(w[1])), Math.round(Number(h[1]))]
  return null
}

export function readSize(file: string): ImageSize | null {
  const buf = readFileSync(file)
  if (buf.length < 32) return null
  if (/\.svg$/i.test(file)) return svg(buf)
  return png(buf) ?? jpeg(buf) ?? gif(buf) ?? webp(buf)
}

/**
 * Every image under `public/` gets its intrinsic size baked into a virtual
 * module, so `Figure` can emit width/height without the author knowing them.
 * Without this an MDX image reserves no space and the article reflows on load.
 */
export function imageMeta(): Plugin {
  const VIRTUAL_ID = 'virtual:image-meta'
  const RESOLVED_ID = `\0${VIRTUAL_ID}`

  const scan = () => {
    const sizes: Record<string, ImageSize> = {}
    const walk = (dir: string) => {
      for (const entry of readdirSync(dir, { withFileTypes: true })) {
        const file = join(dir, entry.name)
        if (entry.isDirectory()) {
          walk(file)
          continue
        }
        if (!EXT.test(entry.name) || !statSync(file).isFile()) continue
        const size = readSize(file)
        if (size) sizes[`/${file.slice(PUBLIC_DIR.length + 1)}`] = size
      }
    }
    walk(PUBLIC_DIR)
    return sizes
  }

  return {
    name: 'image-meta',
    resolveId(id) {
      return id === VIRTUAL_ID ? RESOLVED_ID : null
    },
    load(id) {
      if (id !== RESOLVED_ID) return null
      return `export default ${JSON.stringify(scan())}`
    },
    configureServer(server) {
      let snapshot = JSON.stringify(scan())
      let timer: ReturnType<typeof setTimeout> | undefined
      const check = (file: string) => {
        if (!file.includes(`/${PUBLIC_DIR}/`) || !EXT.test(file)) return
        clearTimeout(timer)
        timer = setTimeout(() => {
          const next = JSON.stringify(scan())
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
