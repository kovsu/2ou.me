import site from './site.json'
import type { Post } from './content'

/** No trailing slash, so every join below produces exactly one. */
export const ORIGIN = site.url.replace(/\/+$/, '')

/**
 * The home page canonical carries the trailing slash; every other page has a
 * path and does not. canonical, og:url, JSON-LD and the sitemap all read from
 * here so the four can never disagree.
 */
export const homeUrl = `${ORIGIN}/`
export const openSourceUrl = `${ORIGIN}/open-source`

export const postUrl = (slug: string) => `${ORIGIN}/writing/${encodeURIComponent(slug)}`

/** OG endpoints live one segment below the page they illustrate. */
export const ogUrl = (pageUrl: string) => `${pageUrl.replace(/\/+$/, '')}/opengraph-image.png`

/** Publication instant. One value feeds RSS pubDate, article:published_time and JSON-LD. */
export const publishedAt = (date: string) => `${date}T12:00:00.000Z`

export const rssDate = (date: string) => new Date(publishedAt(date)).toUTCString()

/** RSS 2.0 language codes are RFC 1766; the frontmatter values map 1:1. */
export const RSS_LANGUAGE: Record<Post['lang'], string> = {
  en: 'en',
  'zh-Hans': 'zh-cn',
}

export const OG_LOCALE: Record<Post['lang'], string> = {
  en: 'en_US',
  'zh-Hans': 'zh_CN',
}

const XML_ENTITIES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&apos;',
}

/**
 * XML 1.0 permits only tab, newline and carriage return below U+0020, plus it
 * forbids the surrogate range and U+FFFE/U+FFFF. A stray control character from
 * frontmatter would make the whole feed unparseable, so drop them before
 * escaping rather than emitting a document no reader can open.
 */
// The `u` flag is load-bearing: without it the surrogate range also matches the
// two halves of a valid astral character, so an emoji in a title would be
// shredded instead of preserved. With it, only unpaired surrogates match.
// biome-ignore lint/suspicious/noControlCharactersInRegex: stripping them is the point
const XML_FORBIDDEN = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\uD800-\uDFFF\uFFFE\uFFFF]/gu

export const xmlEscape = (value: string) =>
  value.replace(XML_FORBIDDEN, '').replace(/[&<>"']/g, (ch) => XML_ENTITIES[ch])

/**
 * Sitemap <loc> and RSS <link> must be percent-encoded first (sitemaps.org)
 * and XML-escaped second, or an `&` in a URL breaks the document.
 */
export const xmlUrl = (url: string) => xmlEscape(encodeURI(url))
