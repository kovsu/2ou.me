import { ImageResponse } from 'next/og'
import { getOgMaterialSrc, OgFrame, OgText } from '@/lib/og'

export const dynamic = 'force-static'
export const runtime = 'nodejs'
export const alt = 'Writing - KonvSuu'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  const materialSrc = await getOgMaterialSrc()

  return new ImageResponse(
    (
      <OgFrame materialSrc={materialSrc}>
        <OgText
          title="Writing"
          subtitle="Thoughts on frontend development, tooling, and the craft of building things well."
        />
      </OgFrame>
    ),
    { ...size },
  )
}
