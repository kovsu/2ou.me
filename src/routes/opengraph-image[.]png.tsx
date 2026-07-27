import { createFileRoute } from '@tanstack/react-router'
import { ImageResponse } from 'takumi-js/response'
import { HomeOG, OG_HEIGHT, OG_WIDTH, ogFonts } from '../lib/og'

const CACHE = {
  'Cache-Control': 'public, max-age=0, must-revalidate',
  'CDN-Cache-Control': 'public, max-age=31536000, immutable',
}

export const Route = createFileRoute('/opengraph-image.png')({
  server: {
    handlers: {
      GET: () =>
        new ImageResponse(<HomeOG />, {
          width: OG_WIDTH,
          height: OG_HEIGHT,
          format: 'png',
          fonts: ogFonts,
          headers: CACHE,
        }),
    },
  },
})
