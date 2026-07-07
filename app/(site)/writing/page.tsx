import { Metadata } from 'next'
import Link from 'next/link'
import { blog } from '@/.velite'
import { formatDate } from '@/lib/utils'
import { cn } from '@/lib/utils'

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

export default function BlogPage() {
  const posts = blog.sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime()
  })
  const postsByYear = posts.reduce<Map<string, typeof posts>>((groups, post) => {
    const year = new Date(post.date).getFullYear().toString()
    groups.set(year, [...(groups.get(year) ?? []), post])
    return groups
  }, new Map())

  return (
    <div className="writing-glass mx-auto mt-20 w-full max-w-4xl self-start">
      <div className="writing-content">
        {posts.length > 0 ? (
          <div className="space-y-12">
            {Array.from(postsByYear).map(([year, yearPosts]) => (
              <section
                key={year}
                className="grid grid-cols-1 gap-4 md:grid-cols-[72px_minmax(0,42rem)]"
              >
                <div className="pt-5 font-mono text-label-12 text-muted-foreground tabular-nums">
                  {year}
                </div>
                <div>
                  {yearPosts.map((post, index) => (
                    <Link
                      key={post.slug}
                      href={`/writing/${post.slug}`}
                      className={cn(
                        'group block px-4 py-5',
                        'transition-[background-color,color] duration-150',
                      )}
                    >
                      <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_8.5rem] md:items-start">
                        <div className="min-w-0">
                          <div className="mb-2 flex flex-wrap items-center gap-2 font-mono text-label-11 uppercase tracking-[0.08em] text-muted-foreground">
                            <span>{String(index + 1).padStart(2, '0')}</span>
                            {post.tags?.slice(0, 2).map((tag) => (
                              <span key={tag}>{tag}</span>
                            ))}
                          </div>
                          <h2
                            className={cn(
                              'mb-2 text-copy-18 font-medium text-foreground',
                              'transition-colors duration-150',
                              '[@media(hover:hover)]:group-hover:text-accent',
                            )}
                          >
                            {post.title}
                          </h2>
                          {post.description && (
                            <p className="max-w-xl text-copy-14 text-muted-foreground">
                              {post.description}
                            </p>
                          )}
                        </div>
                        <time
                          dateTime={post.date}
                          className="font-mono text-label-11 text-muted-foreground tabular-nums md:pt-8 md:text-right"
                        >
                          {formatDate(post.date)}
                        </time>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <p className="text-copy-16 text-muted-foreground">No posts yet.</p>
        )}
      </div>
    </div>
  )
}
