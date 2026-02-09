import { ImageResponse } from 'next/og'
import { blog } from '@/.velite'

export const dynamic = 'force-static'
export const alt = 'Blog Post'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export function generateStaticParams() {
  return blog.map((post) => ({
    slug: post.slug,
  }))
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = blog.find((p) => p.slug === slug)

  const title = post?.title || 'Blog'
  const description = post?.description || ''
  const date = post?.date
    ? new Date(post.date)
        .toLocaleDateString('en-US', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
        })
        .replace(/\//g, '.')
    : ''

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#080808',
          padding: '60px 80px',
          position: 'relative',
        }}
      >
        {/* Grid lines */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `
              linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px',
          }}
        />

        {/* Left accent line */}
        <div
          style={{
            position: 'absolute',
            left: 80,
            top: 0,
            bottom: 0,
            width: 1,
            background:
              'linear-gradient(to bottom, transparent, rgba(255,255,255,0.12) 20%, rgba(255,255,255,0.12) 80%, transparent)',
          }}
        />

        {/* Header - section number style */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            marginBottom: 'auto',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <div
            style={{
              fontSize: 13,
              color: '#f2f2f2',
              fontFamily: 'monospace',
            }}
          >
            003
          </div>
          <div
            style={{
              fontSize: 13,
              color: 'rgba(255,255,255,0.25)',
              fontFamily: 'monospace',
            }}
          >
            /
          </div>
          <div
            style={{
              fontSize: 13,
              color: 'rgba(255,255,255,0.35)',
              fontFamily: 'monospace',
            }}
          >
            WRITING
          </div>
          <div
            style={{
              flex: 1,
              height: 1,
              background: 'rgba(255,255,255,0.08)',
              marginLeft: 12,
            }}
          />
          <div
            style={{
              fontSize: 13,
              color: 'rgba(255,255,255,0.25)',
              fontFamily: 'monospace',
            }}
          >
            {date}
          </div>
        </div>

        {/* Main content */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            position: 'relative',
            zIndex: 1,
            paddingRight: 40,
            marginBottom: 'auto',
          }}
        >
          <div
            style={{
              fontSize: title.length > 40 ? 42 : 52,
              fontWeight: 600,
              color: '#f2f2f2',
              letterSpacing: '-0.02em',
              lineHeight: 1.25,
              marginBottom: 20,
            }}
          >
            {title}
          </div>
          {description && (
            <div
              style={{
                fontSize: 18,
                color: 'rgba(255,255,255,0.4)',
                lineHeight: 1.6,
                maxWidth: '85%',
              }}
            >
              {description}
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <div
            style={{
              fontSize: 13,
              color: 'rgba(255,255,255,0.25)',
              fontFamily: 'monospace',
            }}
          >
            2ou.me/blog
          </div>
          <div
            style={{
              fontSize: 13,
              color: 'rgba(255,255,255,0.35)',
              fontFamily: 'monospace',
            }}
          >
            KonvSuu
          </div>
        </div>
      </div>
    ),
    { ...size },
  )
}
