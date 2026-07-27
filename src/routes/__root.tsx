/// <reference types="vite/client" />
import type { ReactNode } from 'react'
import { Outlet, createRootRoute, HeadContent, Scripts } from '@tanstack/react-router'
import '@fontsource-variable/recursive/full.css'
import '@fontsource/maple-mono/400.css'
import '@fontsource/maple-mono/500.css'
import appCss from '../styles.css?url'
import site from '../lib/site.json'
import { SmoothScroll } from '../components/smooth'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'color-scheme', content: 'dark' },
      { title: site.name },
      { name: 'description', content: site.description },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: site.name },
      { property: 'og:title', content: site.name },
      { property: 'og:description', content: site.description },
      { property: 'og:url', content: site.url },
      { property: 'og:image', content: `${site.url}/opengraph-image.png` },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', href: '/monochrome.svg' },
      {
        rel: 'alternate',
        type: 'application/rss+xml',
        title: site.name,
        href: `${site.url}/feed.xml`,
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
        <Scripts />
      </body>
    </html>
  )
}

export default function RootComponent() {
  return <Outlet />
}
