import { createFileRoute } from '@tanstack/react-router'
import { posts } from '../lib/content'
import site from '../lib/site.json'

const xmlEscape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export const Route = createFileRoute('/feed.xml')({
  server: {
    handlers: {
      GET: () => {
        const items = posts
          .map((post) => {
            const url = `${site.url}/writing/${post.slug}`
            return `    <item>
      <title>${xmlEscape(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
${post.description ? `      <description>${xmlEscape(post.description)}</description>\n` : ''}    </item>`
          })
          .join('\n')

        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xmlEscape(site.name)}</title>
    <link>${site.url}</link>
    <description>${xmlEscape(site.description)}</description>
    <language>en</language>
    <atom:link href="${site.url}/feed.xml" rel="self" type="application/rss+xml"/>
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
