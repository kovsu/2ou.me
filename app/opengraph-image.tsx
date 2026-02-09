import { ImageResponse } from 'next/og'

export const dynamic = 'force-static'
export const alt = 'KonvSuu'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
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
              'linear-gradient(to bottom, transparent, rgba(255,255,255,0.08) 20%, rgba(255,255,255,0.08) 80%, transparent)',
          }}
        />
        {/* Right accent line */}
        <div
          style={{
            position: 'absolute',
            right: 80,
            top: 0,
            bottom: 0,
            width: 1,
            background:
              'linear-gradient(to bottom, transparent, rgba(255,255,255,0.08) 20%, rgba(255,255,255,0.08) 80%, transparent)',
          }}
        />

        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 'auto',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <div
            style={{
              fontSize: 13,
              color: 'rgba(255,255,255,0.35)',
              fontFamily: 'monospace',
              letterSpacing: '0.05em',
            }}
          >
            v1.0.0
          </div>
          <div
            style={{
              fontSize: 13,
              color: 'rgba(255,255,255,0.35)',
              fontFamily: 'monospace',
            }}
          >
            28.07°N 113.01°E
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
            marginBottom: 'auto',
          }}
        >
          <div
            style={{
              fontSize: 72,
              fontWeight: 600,
              color: '#f2f2f2',
              letterSpacing: '-0.03em',
              lineHeight: 1,
              marginBottom: 20,
            }}
          >
            KonvSuu
          </div>
          <div
            style={{
              fontSize: 20,
              color: 'rgba(255,255,255,0.45)',
              lineHeight: 1.6,
              marginBottom: 6,
            }}
          >
            Open Source Enthusiast
          </div>
          <div
            style={{
              fontSize: 14,
              color: 'rgba(255,255,255,0.25)',
              fontFamily: 'monospace',
            }}
          >
            Always Learning, Always Building.
          </div>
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
            2ou.me
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 20,
            }}
          >
            <div
              style={{
                fontSize: 13,
                color: 'rgba(255,255,255,0.25)',
                fontFamily: 'monospace',
              }}
            >
              GitHub
            </div>
            <div
              style={{
                fontSize: 13,
                color: 'rgba(255,255,255,0.25)',
                fontFamily: 'monospace',
              }}
            >
              X
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  )
}
