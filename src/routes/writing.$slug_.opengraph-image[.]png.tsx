import { createFileRoute } from '@tanstack/react-router'
import { ImageResponse } from 'takumi-js/response'
import { posts } from '../lib/content'
import { OG_CACHE_HEADERS, OG_HEIGHT, OG_WIDTH, PostOG, ogFonts } from '../lib/og'

export const Route = createFileRoute('/writing/$slug_/opengraph-image.png')({
  server: {
    handlers: {
      GET: ({ params }) => {
        const doc = posts.find((post) => post.slug === params.slug)
        if (!doc) return new Response('Not found', { status: 404 })

        return new ImageResponse(<PostOG title={doc.title} date={doc.date} />, {
          width: OG_WIDTH,
          height: OG_HEIGHT,
          format: 'png',
          fonts: ogFonts,
          headers: OG_CACHE_HEADERS,
        })
      },
    },
  },
})
