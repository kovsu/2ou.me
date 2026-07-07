import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { blog } from '@/.velite'
import { TableOfContents } from '@/components/TableOfContents'
import { MDXContent } from '@/components/mdx/MDXContent'
import { formatDate } from '@/lib/utils'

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

  return (
    <article className="article-detail min-h-screen bg-background">
      {/* Mobile TOC */}
      <div className="sticky top-0 z-10 border-b border-foreground/10 bg-background/80 px-6 py-4 backdrop-blur-lg xl:hidden">
        <TableOfContents links={post.toc} />
      </div>

      <div className="relative mx-auto w-full max-w-[1100px] px-6 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-[46rem]">
          <header className="mb-12">
            <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-label-11 uppercase tracking-[0.08em] text-muted-foreground">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              {post.tags?.map((tag) => (
                <span key={tag}>#{tag}</span>
              ))}
            </div>
            <h1 className="article-title max-w-[42rem] text-[34px] font-medium leading-[1.16] tracking-normal md:text-[46px]">
              {post.title}
            </h1>
            {post.description && (
              <p className="article-dek mt-5 max-w-[40rem] text-copy-18">
                {post.description}
              </p>
            )}
          </header>

          <MDXContent
            code={post.body}
            className="article-prose prose prose-invert max-w-none prose-headings:font-medium prose-headings:tracking-normal prose-h2:mb-4 prose-h2:mt-16 prose-h2:text-title-24 prose-h3:mb-3 prose-h3:mt-10 prose-h3:text-title-20 prose-p:text-copy-16 prose-p:leading-8 prose-a:underline prose-a:underline-offset-4 prose-a:transition-colors prose-a:duration-150 prose-strong:font-medium prose-code:text-sm prose-code:bg-foreground/10 prose-code:px-1.5 prose-code:py-0.5 prose-code:before:content-none prose-code:after:content-none prose-pre:bg-transparent prose-pre:border-0 prose-img:my-8 prose-ul:my-6 prose-ol:my-6 prose-li:text-copy-16 prose-li:leading-8"
          />
        </div>

        <aside className="fixed left-[calc(50%+25rem)] top-24 hidden w-56 xl:block">
          <TableOfContents links={post.toc} />
        </aside>
      </div>
    </article>
  )
}
