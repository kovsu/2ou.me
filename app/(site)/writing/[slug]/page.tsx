import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import Link from 'next/link'
import { CarbonIcon } from '@/components/icons'
import { posts as blog } from '@/lib/posts'
import { TableOfContents } from '@/components/TableOfContents'
import { MDXContent } from '@/components/mdx/MDXContent'
import { cn, formatDate } from '@/lib/utils'

interface BlogPostProps {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return blog.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: BlogPostProps): Promise<Metadata> {
  const { slug } = await params
  const post = blog.find((p) => p.slug === slug)

  if (!post) return {}

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: `/writing/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `/writing/${post.slug}`,
      type: 'article',
      publishedTime: post.date,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
    },
  }
}

export default async function BlogPost({ params }: BlogPostProps) {
  const { slug } = await params
  const post = blog.find((p) => p.slug === slug)

  if (!post) notFound()

  // CJK titles keep normal tracking; negative letter-spacing is Latin-only.
  const cjkTitle = /[\u3000-\u9fff\uf900-\ufaff]/.test(post.title)

  return (
    <article className="article-detail w-full">
      <div className="page-enter relative mx-auto w-full max-w-shell pb-12 pt-24">
        <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_45rem_minmax(0,1fr)]">
          <header className="mx-auto mb-16 w-full max-w-reading xl:col-start-2 xl:row-start-1 xl:mx-0">
            <Link
              href="/writing"
              className="inline-flex min-h-10 items-center gap-2 font-mono text-label-12 text-muted-foreground transition-colors duration-150 [@media(hover:hover)]:hover:text-foreground"
            >
              <CarbonIcon name="arrow-left" className="size-3.5 shrink-0" />
              <span>Writing</span>
            </Link>
            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-label-11 uppercase tracking-[0.08em] text-muted-foreground">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              {post.tags?.map((tag) => (
                <span key={tag}>#{tag}</span>
              ))}
            </div>
            <h1
              className={cn(
                'article-title mt-4 text-article-32 font-normal md:text-article-48',
                cjkTitle
                  ? 'tracking-normal'
                  : 'tracking-[-0.018em] md:tracking-[-0.022em]',
              )}
            >
              {post.title}
            </h1>
            {post.description ? (
              <p className="article-dek mt-6 max-w-article-lede text-copy-18">
                {post.description}
              </p>
            ) : null}
          </header>

          {post.toc.length > 0 ? (
            <aside className="pointer-events-none fixed inset-x-0 top-0 z-30 xl:contents">
              <TableOfContents links={post.toc} />
            </aside>
          ) : null}

          <MDXContent
            code={post.body}
            className="article-prose prose prose-invert mx-auto w-full max-w-reading prose-headings:font-medium prose-headings:tracking-normal prose-h2:mb-6 prose-h2:mt-12 [&>h2:first-child]:mt-0 prose-h2:text-title-24 prose-h3:mb-4 prose-h3:mt-8 prose-h3:text-title-20 prose-p:text-copy-16 prose-p:leading-7 prose-a:underline prose-a:underline-offset-4 prose-a:transition-colors prose-a:duration-150 prose-strong:font-medium prose-code:font-mono prose-code:text-[0.85em] prose-code:font-normal prose-code:text-[#eb5757] prose-code:bg-foreground/[0.08] prose-code:rounded-[3px] prose-code:px-[0.35em] prose-code:py-[0.15em] prose-code:before:content-none prose-code:after:content-none prose-pre:bg-transparent prose-pre:border-0 prose-img:my-8 prose-ul:my-6 prose-ol:my-6 prose-li:text-copy-16 prose-li:leading-7 xl:col-start-2 xl:mx-0 xl:row-start-2"
          />
        </div>
      </div>
    </article>
  )
}
