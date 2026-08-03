import { createFileRoute } from '@tanstack/react-router'
import { ImageResponse } from 'takumi-js/response'
import { OG_CACHE_HEADERS, OG_HEIGHT, OG_WIDTH, OpenSourceOG, ogFonts } from '../lib/og'

export const Route = createFileRoute('/open-source_/opengraph-image.png')({
  server: {
    handlers: {
      GET: () =>
        new ImageResponse(<OpenSourceOG />, {
          width: OG_WIDTH,
          height: OG_HEIGHT,
          format: 'png',
          fonts: ogFonts,
          headers: OG_CACHE_HEADERS,
        }),
    },
  },
})
