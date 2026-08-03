import { createFileRoute } from '@tanstack/react-router'
import { ImageResponse } from 'takumi-js/response'
import { HomeOG, OG_CACHE_HEADERS, OG_HEIGHT, OG_WIDTH, ogFonts } from '../lib/og'

export const Route = createFileRoute('/opengraph-image.png')({
  server: {
    handlers: {
      GET: () =>
        new ImageResponse(<HomeOG />, {
          width: OG_WIDTH,
          height: OG_HEIGHT,
          format: 'png',
          fonts: ogFonts,
          headers: OG_CACHE_HEADERS,
        }),
    },
  },
})
