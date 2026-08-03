import { Suspense, use } from 'react'
import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { posts, readingMinutes } from '../lib/content'
import type { CompiledPost, Post } from '../lib/content'
import site from '../lib/site.json'
import { ORIGIN, OG_LOCALE, ogUrl, postUrl, publishedAt } from '../lib/urls'
import { notFoundMeta } from '../components/not-found'
import { mdxComponents } from '../components/mdx'
import { TocRail } from '../components/toc'

interface TrackedPromise<T> extends Promise<T> {
  status?: 'fulfilled'
  value?: T
}

const postCache = new Map<string, TrackedPromise<CompiledPost>>()

function postPromise(slug: string) {
  let promise = postCache.get(slug)
  if (!promise) {
    promise = import('../lib/bodies').then((bodies) => {
      const load = bodies.loadPost(slug)
      if (!load) throw notFound()
      return load()
    })
    postCache.set(slug, promise)
  }
  return promise
}

export const Route = createFileRoute('/writing/$slug')({
  component: Article,
  loader: async ({ params }) => {
    const doc = posts.find((post) => post.slug === params.slug)
    if (!doc) throw notFound()
    const promise = postPromise(params.slug)
    const mod = await promise
    promise.status = 'fulfilled'
    promise.value = mod
  },
  head: ({ params }) => {
    const idx = posts.findIndex((post) => post.slug === params.slug)
    if (idx === -1) {
      return { meta: notFoundMeta(`/writing/${encodeURIComponent(params.slug)}`) }
    }
    const doc = posts[idx]
    const epNo = posts.length - idx
    const url = postUrl(doc.slug)
    const description =
      doc.description ?? `第 ${epNo} 話『${doc.title}』— ${site.name} の連載より。${doc.date}`
    return {
      links: [{ rel: 'canonical', href: url }],
      meta: [
        { title: `第 ${epNo} 話『${doc.title}』· ${site.name}` },
        { name: 'description', content: description },
        { property: 'og:type', content: 'article' },
        { property: 'og:site_name', content: site.name },
        { property: 'og:title', content: `第 ${epNo} 話『${doc.title}』` },
        { property: 'og:description', content: description },
        { property: 'og:url', content: url },
        { property: 'og:locale', content: OG_LOCALE[doc.lang] },

        { property: 'og:image', content: ogUrl(url) },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:type', content: 'image/png' },
        { property: 'og:image:alt', content: `第 ${epNo} 話『${doc.title}』— ${site.name}` },
        { property: 'article:published_time', content: publishedAt(doc.date) },
        { property: 'article:author', content: 'https://github.com/kovsu' },
        ...doc.tags.map((tag) => ({ property: 'article:tag', content: tag })),
        { name: 'twitter:card', content: 'summary_large_image' },
        {
          'script:ld+json': {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            '@id': `${url}#article`,
            headline: doc.title,
            description,
            datePublished: publishedAt(doc.date),
            inLanguage: doc.lang,
            image: ogUrl(url),
            mainEntityOfPage: url,
            author: { '@type': 'Person', '@id': `${ORIGIN}/#person`, name: site.name },
            publisher: { '@id': `${ORIGIN}/#person` },
            ...(doc.tags.length > 0 ? { keywords: doc.tags.join(', ') } : {}),
          },
        },
      ],
    }
  },
})

function Article() {
  const { slug } = Route.useParams()
  const doc = posts.find((post) => post.slug === slug)
  const promise = doc ? postPromise(slug) : null
  if (!doc || !promise) throw notFound()

  return (
    <main className="page" lang={doc.lang}>
      <Suspense fallback={null}>
        <ArticleBody doc={doc} promise={promise} />
      </Suspense>
    </main>
  )
}

function ArticleBody({ doc, promise }: { doc: Post; promise: Promise<CompiledPost> }) {
  const mod = use(promise)
  const MDX = mod.default
  const minutes = readingMinutes(mod.structuredData.contents.map((node) => node.content).join(' '))
  const idx = posts.findIndex((post) => post.slug === doc.slug)
  const epNo = posts.length - idx
  const nextPost = idx > 0 ? posts[idx - 1] : null

  return (
    <>
      <TocRail items={mod.toc} />
      <div className="colWide" data-kind={doc.kind} data-scenes={doc.scenes || undefined}>
        <Link className="aBack" to="/" lang="ja">
          ← 目次
        </Link>
        <p className="epNo" lang="ja">
          第 {epNo} 話
        </p>
        <h1 className="aTitle">{doc.title}</h1>
        <p className="aMeta">
          {doc.date} · {doc.kind} · {minutes} min read
          {doc.tags.length > 0 ? ` · ${doc.tags.join(' · ')}` : ''}
        </p>
        {doc.description ? <p className="standfirst">{doc.description}</p> : null}
        <article className="prose">
          <MDX components={mdxComponents} />
        </article>

        <div className="aEnd">
          <div className="aEndMeta">
            <Link className="aBack" to="/" lang="ja">
              ← 目次
            </Link>
            <p className="aMeta" lang="ja">
              第 {epNo} 話・完・{doc.date}
            </p>
          </div>
        </div>

        <p className="nextEp" lang="ja">
          {nextPost ? (
            <Link to="/writing/$slug" params={{ slug: nextPost.slug }}>
              次回、『{nextPost.title}』→
            </Link>
          ) : (
            <span className="soon">次回（連載中…）</span>
          )}
        </p>
      </div>
    </>
  )
}
