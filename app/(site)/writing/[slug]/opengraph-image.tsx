import { ImageResponse } from 'next/og'
import { posts as blog } from '@/lib/posts'
import { getOgMaterialSrc, OgFrame, OgText } from '@/lib/og'

export const dynamic = 'force-static'
export const runtime = 'nodejs'
export const alt = 'Writing Post'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

function getTitleSize(title: string) {
  if (title.length > 56) return 40
  if (title.length > 38) return 48
  return 58
}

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
  const title = post?.title || 'Writing'
  const materialSrc = await getOgMaterialSrc()

  return new ImageResponse(
    (
      <OgFrame materialSrc={materialSrc}>
        <OgText
          title={title}
          titleSize={getTitleSize(title)}
          subtitle={post?.description}
        />
      </OgFrame>
    ),
    { ...size },
  )
}
