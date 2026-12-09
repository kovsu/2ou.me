import { Link } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'
import site from '../lib/site.json'
import { ORIGIN, ogUrl, homeUrl } from '../lib/urls'

export const NOT_FOUND_TITLE = `Not Found · ${site.name}`
export const NOT_FOUND_DESCRIPTION = 'This page could not be found.'

/**
 * Head entries for any route that resolves to "no such page". Every inherited
 * value that would otherwise still describe the home page is restated — a 404
 * that unfurls as `og:url = https://2ou.me/` is claiming to be the front page.
 * `path` is the unmatched path so the tag names the URL that was actually
 * requested; the card image stays the site card because a missing page has no
 * artwork of its own.
 */
export const notFoundMeta = (path?: string) => [
  { title: NOT_FOUND_TITLE },
  { name: 'description', content: NOT_FOUND_DESCRIPTION },
  { name: 'robots', content: 'noindex, follow' },
  { property: 'og:type', content: 'website' },
  { property: 'og:title', content: NOT_FOUND_TITLE },
  { property: 'og:description', content: NOT_FOUND_DESCRIPTION },
  { property: 'og:url', content: path ? `${ORIGIN}/${path.replace(/^\/+/, '')}` : homeUrl },
  { property: 'og:image', content: ogUrl(homeUrl) },
  { property: 'og:image:alt', content: NOT_FOUND_TITLE },
]

export function NotFound() {
  return (
    <main className="page">
      <div className="col notFound">
        <p className="aMeta">404</p>
        <p>This page could not be found.</p>
        <Link className="aBack" to="/">
          <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
          <span>Home</span>
        </Link>
      </div>
    </main>
  )
}
