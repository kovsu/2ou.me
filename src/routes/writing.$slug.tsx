import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { posts } from '../lib/content'
import site from '../lib/site.json'
import { mdxComponents } from '../components/mdx'
import { TocRail } from '../components/toc'
import { Stamp } from '../components/stamp'

export const Route = createFileRoute('/writing/$slug')({
  component: Article,
  head: ({ params }) => {
    const doc = posts.find((post) => post.slug === params.slug)
    if (!doc) return { meta: [] }
    const url = `${site.url}/writing/${doc.slug}`
    return {
      meta: [
        { title: `${doc.title} · ${site.name}` },
        ...(doc.description ? [{ name: 'description', content: doc.description }] : []),
        { property: 'og:type', content: 'article' },
        { property: 'og:site_name', content: site.name },
        { property: 'og:title', content: doc.title },
        ...(doc.description ? [{ property: 'og:description', content: doc.description }] : []),
        { property: 'og:url', content: url },

        { property: 'og:image', content: `${url}/opengraph-image.png` },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'article:published_time', content: doc.date },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
    }
  },
})

function Article() {
  const { slug } = Route.useParams()
  const doc = posts.find((post) => post.slug === slug)
  if (!doc) throw notFound()

  const MDX = doc.body

  return (
    <main className="page" lang={doc.lang}>
      <TocRail items={doc.toc} />
      <div className="colWide">
        <Link className="aBack" to="/">
          ← Writing
        </Link>
        <h1 className="aTitle">{doc.title}</h1>
        <p className="aMeta">
          {doc.date} · {doc.minutes} min read
          {doc.tags.length > 0 ? ` · ${doc.tags.join(' · ')}` : ''}
        </p>
        {doc.description ? <p className="standfirst">{doc.description}</p> : null}

        <article className="prose">
          <MDX components={mdxComponents} />
        </article>

        <div className="aEnd">
          <div className="aEndMeta">
            <Link className="aBack" to="/">
              ← Writing
            </Link>
            <p className="aMeta">Written {doc.date}</p>
          </div>
          <Stamp kind={doc.kind} />
        </div>
      </div>
    </main>
  )
}
