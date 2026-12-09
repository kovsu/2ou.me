/// <reference types="vite/client" />
import type { ReactNode } from 'react'
import {
  Outlet,
  Link,
  createRootRoute,
  HeadContent,
  Scripts,
  useRouterState,
} from '@tanstack/react-router'
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import appCss from '../styles.css?url'
import site from '../lib/site.json'
import { ORIGIN, homeUrl, ogUrl } from '../lib/urls'
import { THEME_COLOR_META_ID, THEME_META_COLOR, themeBootstrap } from '../lib/theme'
import { ThemeToggle } from '../components/theme-toggle'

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
      { property: 'og:image:alt', content: `${site.name} — AI engineer` },
      { property: 'og:locale', content: 'en_US' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:site', content: site.x },
      { name: 'twitter:creator', content: site.x },
    ],
    links: [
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

function TopBar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const isHome = pathname === '/'

  return (
    <div className="topBar">
      <div className="topBarInner">
        {isHome ? (
          <span />
        ) : (
          <Link className="topHome" to="/" aria-label="Home" title="Home">
            <img
              className="topAvatar"
              src="/stickers/avatar.png?v=4"
              alt=""
              width={28}
              height={28}
              draggable={false}
            />
          </Link>
        )}
        <ThemeToggle />
      </div>
    </div>
  )
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <meta id={THEME_COLOR_META_ID} name="theme-color" content={THEME_META_COLOR.light} />
        {/* Must run before the stylesheet paints so a dark first load never flashes paper-white. */}
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: static string built from our own constants */}
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
        <HeadContent />
      </head>
      <body>
        <TopBar />
        {children}
        <Scripts />
      </body>
    </html>
  )
}

export default function RootComponent() {
  return <Outlet />
}
