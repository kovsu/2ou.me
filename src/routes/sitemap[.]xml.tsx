import { createFileRoute } from '@tanstack/react-router'
import type { FileRouteTypes } from '../routeTree.gen'
import { posts } from '../lib/content'
import { ORIGIN, postUrl, xmlUrl } from '../lib/urls'

type FullPath = FileRouteTypes['fullPaths']

/**
 * Routes that are not indexable HTML pages: generated endpoints (`.png`, `.xml`)
 * and anything with a path parameter, which is enumerated from `posts` instead.
 * Intersecting with `FullPath` means a pattern that matches nothing real cannot
 * silently rot.
 */
type Endpoint = Extract<FullPath, `${string}.png` | `${string}.xml` | `${string}$${string}`>

type StaticPage = Exclude<FullPath, Endpoint>

/**
 * A Record over the remaining union — adding a page route breaks the build until
 * it is listed here, so the sitemap cannot quietly fall behind the router. The
 * URLs come from the generated route tree, never from filenames.
 */
const STATIC_PAGES: Record<StaticPage, true> = {
  '/': true,
  '/open-source': true,
}

const staticPaths = Object.keys(STATIC_PAGES).sort() as StaticPage[]

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: () => {
        const urls: { loc: string; lastmod?: string }[] = [
          ...staticPaths.map((path) => ({ loc: `${ORIGIN}${path}` })),
          ...posts.map((post) => ({ loc: postUrl(post.slug), lastmod: post.date })),
        ]

        const entries = urls
          .map(({ loc, lastmod }) =>
            [
              '  <url>',
              `    <loc>${xmlUrl(loc)}</loc>`,
              ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
              '  </url>',
            ].join('\n'),
          )
          .join('\n')

        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`
        return new Response(xml, {
          headers: {
            'Content-Type': 'application/xml; charset=utf-8',
            'Cache-Control': 'public, max-age=0, must-revalidate',
            'CDN-Cache-Control': 'public, max-age=3600',
          },
        })
      },
    },
  },
})
