/// <reference types="vite/client" />
import type { ReactNode } from 'react'
import { Outlet, createRootRoute, HeadContent, Scripts } from '@tanstack/react-router'
import '@fontsource/maple-mono/400.css'
import '@fontsource/maple-mono/500.css'
import structuralWoff2 from '../fonts/structural-400.woff2?url'
import appCss from '../styles.css?url'
import site from '../lib/site.json'
import { ORIGIN, homeUrl, ogUrl } from '../lib/urls'
import { THEME_COLOR_META_ID, THEME_META_COLOR, themeBootstrap } from '../lib/theme'
import { ThemeToggle } from '../components/theme-toggle'
import { EntryLoader } from '../components/entry-loader'

const entryBootstrap =
  "document.documentElement.dataset.entry='pending';window.__entryFallback=window.setTimeout(()=>document.documentElement.removeAttribute('data-entry'),10000)"

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: site.name },
      { name: 'description', content: site.description },
      { name: 'author', content: site.name },
      { name: 'application-name', content: site.name },
      { name: 'apple-mobile-web-app-title', content: site.name },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: site.name },
      { property: 'og:title', content: site.name },
      { property: 'og:description', content: site.description },
      { property: 'og:url', content: homeUrl },
      { property: 'og:image', content: ogUrl(homeUrl) },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:type', content: 'image/png' },
      { property: 'og:image:alt', content: `${site.name} — 序章『自己紹介』` },
      { property: 'og:locale', content: 'en_US' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:site', content: site.x },
      { name: 'twitter:creator', content: site.x },
    ],
    links: [
      {
        rel: 'preload',
        href: structuralWoff2,
        as: 'font',
        type: 'font/woff2',
        crossOrigin: 'anonymous',
      },
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', href: '/favicon.ico', sizes: 'any' },
      { rel: 'icon', href: '/icon.svg', type: 'image/svg+xml' },
      { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
      {
        rel: 'alternate',
        type: 'application/rss+xml',
        title: site.name,
        href: `${ORIGIN}/feed.xml`,
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <meta id={THEME_COLOR_META_ID} name="theme-color" content={THEME_META_COLOR.light} />
        {/* Must run before the stylesheet paints so a dark first load never flashes paper-white. */}
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: static string built from our own constants */}
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
        {/* The data gate paints the SSR loader before CSS while its timeout prevents a failed client bundle from covering the page forever. */}
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: static entry bootstrap with no user input */}
        <script dangerouslySetInnerHTML={{ __html: entryBootstrap }} />
        <HeadContent />
      </head>
      <body>
        {children}
        <EntryLoader />
        <ThemeToggle />
        <Scripts />
      </body>
    </html>
  )
}

export default function RootComponent() {
  return <Outlet />
}
