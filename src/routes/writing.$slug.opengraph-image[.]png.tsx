import { createFileRoute } from '@tanstack/react-router'
import { ImageResponse } from 'takumi-js/response'
import { posts } from '../lib/content'
import { OG_HEIGHT, OG_WIDTH, PostOG, ogFonts } from '../lib/og'

const CACHE = {
  'Cache-Control': 'public, max-age=0, must-revalidate',
  'CDN-Cache-Control': 'public, max-age=31536000, immutable',
}

export const Route = createFileRoute('/writing/$slug/opengraph-image.png')({
  server: {
    handlers: {
      GET: ({ params }) => {
        const doc = posts.find((post) => post.slug === params.slug)
        if (!doc) return new Response('Not found', { status: 404 })

        return new ImageResponse(<PostOG title={doc.title} />, {
          width: OG_WIDTH,
          height: OG_HEIGHT,
          format: 'png',
          fonts: ogFonts,
          headers: CACHE,
        })
      },
    },
  },
})
