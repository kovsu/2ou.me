import { describe, expect, it } from 'vitest'
import {
  ORIGIN,
  homeUrl,
  ogUrl,
  openSourceUrl,
  postUrl,
  publishedAt,
  rssDate,
  xmlEscape,
  xmlUrl,
} from './urls'

describe('url shapes', () => {
  it('gives the home page exactly one trailing slash and inner pages none', () => {
    expect(homeUrl).toBe(`${ORIGIN}/`)
    expect(openSourceUrl).toBe(`${ORIGIN}/open-source`)
    expect(postUrl('a-slug')).toBe(`${ORIGIN}/writing/a-slug`)
  })

  it('never doubles the slash when building an OG endpoint', () => {
    expect(ogUrl(homeUrl)).toBe(`${ORIGIN}/opengraph-image.png`)
    expect(ogUrl(openSourceUrl)).toBe(`${ORIGIN}/open-source/opengraph-image.png`)
    expect(ogUrl(postUrl('a-slug'))).toBe(`${ORIGIN}/writing/a-slug/opengraph-image.png`)
  })

  it('percent-encodes a slug that would otherwise break a URL', () => {
    expect(postUrl('a b')).toBe(`${ORIGIN}/writing/a%20b`)
  })
})

describe('publication instant', () => {
  it('is the same moment everywhere it is printed', () => {
    const date = '2026-07-16'
    expect(publishedAt(date)).toBe('2026-07-16T12:00:00.000Z')
    expect(new Date(rssDate(date)).toISOString()).toBe(publishedAt(date))
  })

  it('sits far enough from midnight to survive any timezone', () => {
    const hour = new Date(publishedAt('2026-07-16')).getUTCHours()
    expect(hour).toBeGreaterThanOrEqual(12)
    expect(hour).toBeLessThan(13)
  })
})

describe('xmlEscape', () => {
  it('escapes the five predefined entities', () => {
    expect(xmlEscape(`&<>"'`)).toBe('&amp;&lt;&gt;&quot;&apos;')
  })

  it('strips control characters XML 1.0 forbids', () => {
    const bell = String.fromCharCode(7)
    const nul = String.fromCharCode(0)
    expect(xmlEscape(`a${bell}b${nul}c`)).toBe('abc')
  })

  it('keeps the whitespace XML 1.0 allows', () => {
    expect(xmlEscape('a\tb\nc\rd')).toBe('a\tb\nc\rd')
  })

  it('preserves astral characters instead of shredding the surrogate pair', () => {
    // Without the `u` flag the surrogate range matches each half of an emoji,
    // which silently mangled titles.
    expect(xmlEscape('hi 😀')).toBe('hi 😀')
    expect(xmlEscape('𝕏 and 🇯🇵')).toBe('𝕏 and 🇯🇵')
  })

  it('drops an unpaired surrogate', () => {
    expect(xmlEscape(`x${String.fromCharCode(0xd800)}y`)).toBe('xy')
  })

  it('produces something an XML parser accepts', () => {
    const nasty = `Title & <tag> "quoted" ${String.fromCharCode(7)} 😀`
    const doc = `<?xml version="1.0" encoding="UTF-8"?><t>${xmlEscape(nasty)}</t>`
    expect(() => new DOMParser().parseFromString(doc, 'application/xml')).not.toThrow()
  })
})

describe('xmlUrl', () => {
  it('percent-encodes before escaping so an ampersand cannot break the document', () => {
    expect(xmlUrl(`${ORIGIN}/a?x=1&y=2`)).toBe(`${ORIGIN}/a?x=1&amp;y=2`)
  })

  it('encodes non-ASCII paths', () => {
    expect(xmlUrl(`${ORIGIN}/写作`)).toBe(`${ORIGIN}/%E5%86%99%E4%BD%9C`)
  })
})
