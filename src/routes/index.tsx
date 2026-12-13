import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowUpRight, Mail } from 'lucide-react'
import { posts, works } from '../lib/content'
import site from '../lib/site.json'
import { ORIGIN, homeUrl, ogUrl } from '../lib/urls'

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.04 11.04 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

function XIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

const HOME_DESCRIPTION =
  'Konv Suu (kovsu), AI engineer building developer tools, agents, and interfaces.'

export const Route = createFileRoute('/')({
  component: Home,
  head: () => ({
    meta: [
      { title: `${site.name} — AI engineer` },
      { name: 'description', content: HOME_DESCRIPTION },
      { property: 'og:title', content: `${site.name} — AI engineer` },
      { property: 'og:description', content: HOME_DESCRIPTION },
      { property: 'og:url', content: homeUrl },
      { property: 'og:image', content: ogUrl(homeUrl) },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:type', content: 'image/png' },
      { property: 'og:image:alt', content: `${site.name} — AI engineer` },
      { name: 'twitter:title', content: `${site.name} — AI engineer` },
      { name: 'twitter:description', content: HOME_DESCRIPTION },
      { name: 'twitter:image', content: ogUrl(homeUrl) },
      {
        'script:ld+json': {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebSite',
              '@id': `${ORIGIN}/#website`,
              url: homeUrl,
              name: site.name,
              description: site.description,
              inLanguage: 'en',
              publisher: { '@id': `${ORIGIN}/#person` },
            },
            {
              '@type': 'Person',
              '@id': `${ORIGIN}/#person`,
              name: site.name,
              alternateName: 'kovsu',
              url: homeUrl,
              image: `${ORIGIN}/apple-touch-icon.png`,
              jobTitle: 'AI engineer',
              email: 'hi@kovsu.com',
              sameAs: [
                'https://github.com/kovsu',
                'https://x.com/stillalive401',
                'https://www.instagram.com/__y12ou/',
              ],
            },
          ],
        },
      },
    ],
    links: [{ rel: 'canonical', href: homeUrl }],
  }),
})

function groupPostsByYear(list: typeof posts) {
  const groups: { year: string; items: typeof posts }[] = []
  for (const post of list) {
    const year = post.date.slice(0, 4)
    const last = groups[groups.length - 1]
    if (last && last.year === year) last.items.push(post)
    else groups.push({ year, items: [post] })
  }
  return groups
}

function HandStroke() {
  return (
    <svg
      className="handStroke"
      viewBox="0 0 92 10"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M2 7.2 C 26 3.6, 62 2.8, 90 5.4" />
    </svg>
  )
}

function Home() {
  const yearGroups = groupPostsByYear(posts)

  return (
    <main className="page">
      <div className="col">
        <header className="homeIntro">
          <div className="homeIdentity">
            <img
              className="homeAvatar"
              src="/stickers/avatar.png?v=4"
              alt="Konv Suu"
              width={540}
              height={537}
              fetchPriority="high"
              draggable={false}
            />
            <div>
              <h1 className="homeName">Konv Suu</h1>
              <p className="homeRole">AI engineer</p>
            </div>
          </div>

          <p className="homeLead">
            Simple software, built with{' '}
            <span className="handMark">
              taste.
              <HandStroke />
            </span>
          </p>
          <p className="homeBio">
            Working on AI systems, agents, and tools I enjoy using every day.
          </p>

          <nav className="homeLinks" aria-label="Links">
            <a
              href="https://github.com/kovsu"
              target="_blank"
              rel="me noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <GitHubIcon />
            </a>
            <a
              href="https://x.com/stillalive401"
              target="_blank"
              rel="me noopener noreferrer"
              aria-label="X"
              title="X"
            >
              <XIcon />
            </a>
            <a
              href="https://www.instagram.com/__y12ou/"
              target="_blank"
              rel="me noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
            >
              <InstagramIcon />
            </a>
            <a href="mailto:hi@kovsu.com" rel="me" aria-label="Email" title="hi@kovsu.com">
              <Mail size={16} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </nav>
        </header>

        <div className="homeSections">
          <section className="homeSection">
            <h2 className="sectionTitle">Writing</h2>
            {yearGroups.length > 0 ? (
              <div className="yearList">
                {yearGroups.map((group) => (
                  <div className="yearGroup" key={group.year}>
                    <div className="yearLabel">{group.year}</div>
                    <div className="rowStack">
                      {group.items.map((post) => (
                        <Link
                          key={post.slug}
                          className="surfaceRow"
                          to="/writing/$slug"
                          params={{ slug: post.slug }}
                        >
                          <span className="rowMain">
                            <span className="rowTitle">{post.title}</span>
                            {post.description ? (
                              <span className="rowDesc">{post.description}</span>
                            ) : null}
                          </span>
                          <span className="rowMeta">
                            <time dateTime={post.date}>{post.date.slice(5)}</time>
                          </span>
                          {post.cover ? (
                            <span className="rowPlate" aria-hidden="true">
                              <img src={post.cover} alt="" loading="lazy" decoding="async" />
                            </span>
                          ) : null}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="homeEmpty">First post coming soon.</p>
            )}
          </section>

          {works.length > 0 ? (
            <section className="homeSection">
              <h2 className="sectionTitle">Works</h2>
              <div className="rowStack">
                {works.map((work) => (
                  <a
                    key={work.slug}
                    className="surfaceRow"
                    href={work.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="rowMain">
                      <span className="rowTitle">{work.title}</span>
                      {work.description ? (
                        <span className="rowDesc">{work.description}</span>
                      ) : null}
                    </span>
                    <span className="rowMeta">
                      <ArrowUpRight
                        size={14}
                        strokeWidth={1.75}
                        className="rowArrow"
                        aria-hidden="true"
                      />
                    </span>
                  </a>
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </div>
    </main>
  )
}
