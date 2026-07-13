import { Metadata } from 'next'
import Link from 'next/link'
import { Fragment } from 'react'
import { posts as blog } from '@/lib/posts'
import { WritingScrubber } from '@/components/WritingScrubber'
import { cn } from '@/lib/utils'
import { MIN_SCRUBBER_ITEMS } from '@/lib/writingScrubber'

export const metadata: Metadata = {
  title: 'Writing',
  description: 'Thoughts on code, design, and everything in between.',
  alternates: {
    canonical: '/writing',
  },
  openGraph: {
    title: 'Writing',
    description: 'Thoughts on code, design, and everything in between.',
    url: '/writing',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Writing',
    description: 'Thoughts on code, design, and everything in between.',
  },
}

function shortDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
  })
}

export default function BlogPage() {
  const posts = blog.sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime()
  })
  const scrubberItems = posts.map((post, index) => {
    const year = new Date(post.date).getFullYear().toString()
    return {
      slug: post.slug,
      title: post.title,
      label: `${shortDate(post.date)} · ${post.title}`,
      year,
      newYear:
        index === 0 ||
        new Date(posts[index - 1].date).getFullYear().toString() !== year,
    }
  })
  const showScrubber = posts.length >= MIN_SCRUBBER_ITEMS

  return (
    <div className="page-enter mx-auto mt-24 w-full max-w-content self-start">
      <header className="mb-12">
        <h1 className="text-page-32 font-medium text-foreground md:text-display-56">
          Writing
        </h1>
        <p className="mt-3 max-w-xl text-copy-16 text-muted-foreground md:text-copy-18">
          Thoughts on code, design, and everything in between.
        </p>
      </header>

      {posts.length > 0 ? (
        <div
          className={cn(
            showScrubber && 'md:grid md:grid-cols-[2rem_minmax(0,1fr)] md:gap-6',
          )}
        >
          {/* Tick scrubber: years are long ticks, posts are short ticks */}
          {showScrubber ? <WritingScrubber items={scrubberItems} /> : null}

          <div>
            {posts.map((post, index) => {
              const year = new Date(post.date).getFullYear().toString()
              const newYear =
                index === 0 ||
                new Date(posts[index - 1].date).getFullYear().toString() !== year

              return (
                <Fragment key={post.slug}>
                  {newYear && (
                    <div className="pt-2 font-mono text-label-12 tabular-nums text-accent md:hidden">
                      {year}
                    </div>
                  )}
                  <Link
                    id={post.slug}
                    href={`/writing/${post.slug}`}
                    className="writing-row group block max-w-reading scroll-mt-24 py-5"
                  >
                    <time
                      dateTime={post.date}
                      className="font-mono text-label-11 uppercase tracking-[0.08em] text-muted-foreground tabular-nums"
                    >
                      {shortDate(post.date)}, {year}
                    </time>
                    <h2
                      className={cn(
                        'mt-2 text-title-20 font-medium text-foreground',
                        'transition-colors duration-150',
                        '[@media(hover:hover)]:group-hover:text-accent',
                      )}
                    >
                      {post.title}
                    </h2>
                    {post.description && (
                      <p className="mt-2 max-w-xl text-copy-14 text-muted-foreground">
                        {post.description}
                      </p>
                    )}
                  </Link>
                </Fragment>
              )
            })}
          </div>
        </div>
      ) : (
        <p className="text-copy-16 text-muted-foreground">No posts yet.</p>
      )}
    </div>
  )
}
