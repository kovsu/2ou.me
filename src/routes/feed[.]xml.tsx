import { createFileRoute } from '@tanstack/react-router'
import { posts } from '../lib/content'
import site from '../lib/site.json'
import { ORIGIN, RSS_LANGUAGE, homeUrl, postUrl, rssDate, xmlEscape, xmlUrl } from '../lib/urls'

/** The channel carries one language; use whichever the catalogue mostly is. */
function dominantLanguage() {
  const tally = new Map<string, number>()
  for (const post of posts) {
    const code = RSS_LANGUAGE[post.lang]
    tally.set(code, (tally.get(code) ?? 0) + 1)
  }
  let best = RSS_LANGUAGE.en
  let seen = 0
  for (const [code, count] of tally) {
    if (count > seen) {
      best = code
      seen = count
    }
  }
  return best
}

export const Route = createFileRoute('/feed.xml')({
  server: {
    handlers: {
      GET: () => {
        const items = posts
          .map((post) => {
            const url = postUrl(post.slug)
            return [
              '    <item>',
              `      <title>${xmlEscape(post.title)}</title>`,
              `      <link>${xmlUrl(url)}</link>`,
              `      <guid isPermaLink="true">${xmlUrl(url)}</guid>`,
              `      <pubDate>${rssDate(post.date)}</pubDate>`,
              `      <dc:language>${xmlEscape(RSS_LANGUAGE[post.lang])}</dc:language>`,
              ...post.tags.map((tag) => `      <category>${xmlEscape(tag)}</category>`),
              ...(post.description
                ? [`      <description>${xmlEscape(post.description)}</description>`]
                : []),
              '    </item>',
            ].join('\n')
          })
          .join('\n')

        const lastBuild = posts[0]
          ? `\n    <lastBuildDate>${rssDate(posts[0].date)}</lastBuildDate>`
          : ''

        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${xmlEscape(site.name)}</title>
    <link>${xmlUrl(homeUrl)}</link>
    <description>${xmlEscape(site.description)}</description>
    <language>${xmlEscape(dominantLanguage())}</language>${lastBuild}
    <atom:link href="${xmlUrl(`${ORIGIN}/feed.xml`)}" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`
        return new Response(xml, {
          headers: {
            'Content-Type': 'application/rss+xml; charset=utf-8',
            'Cache-Control': 'public, max-age=0, must-revalidate',
            'CDN-Cache-Control': 'public, max-age=3600',
          },
        })
      },
    },
  },
})
