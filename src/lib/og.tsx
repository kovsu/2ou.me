import structural700Url from '../fonts/og/structural-700.ttf?inline'
import structural900Url from '../fonts/og/structural-900.ttf?inline'
import monoUrl from '@fontsource/maple-mono/files/maple-mono-latin-800-normal.woff?inline'
import avatarSticker from '../../public/stickers/avatar.png?inline'
import site from './site.json'

const PAPER = '#ffffff'
const INK = '#1c1a17'

export const OG_WIDTH = 1200
export const OG_HEIGHT = 630

/**
 * These URLs are stable but their contents are not — the cards are rebuilt from
 * site.json, the avatar and the post list on every deploy. A year of `immutable`
 * would pin a stale card in every CDN and unfurl cache with no way to bust it,
 * so revalidate daily and serve stale while that happens.
 */
export const OG_CACHE_HEADERS = {
  'Cache-Control': 'public, max-age=0, must-revalidate',
  'CDN-Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
}

const decode = (dataUrl: string) => Buffer.from(dataUrl.split(',')[1], 'base64')

export const ogFonts = [
  {
    name: 'Chill Round Gothic',
    data: decode(structural700Url),
    weight: 700 as const,
    style: 'normal' as const,
  },
  {
    name: 'Chill Round Gothic',
    data: decode(structural900Url),
    weight: 900 as const,
    style: 'normal' as const,
  },
  { name: 'Maple Mono', data: decode(monoUrl), weight: 800 as const, style: 'normal' as const },
]

const outline = (px: number, color: string) =>
  [
    `${-px}px ${-px}px 0 ${color}`,
    `${px}px ${-px}px 0 ${color}`,
    `${-px}px ${px}px 0 ${color}`,
    `${px}px ${px}px 0 ${color}`,
    `0 ${px}px 0 ${color}`,
    `0 ${-px}px 0 ${color}`,
    `${px}px 0 0 ${color}`,
    `${-px}px 0 0 ${color}`,
  ].join(', ')

const CJK = /[　-ヿ㐀-鿿豈-﫿＀-￯]/

const visualWidth = (text: string) => [...text].reduce((n, ch) => n + (CJK.test(ch) ? 2 : 1), 0)

const titleSize = (text: string) => {
  const w = visualWidth(text)
  if (w <= 22) return 104
  if (w <= 40) return 86
  if (w <= 64) return 70
  return 58
}

const clampTitle = (text: string, budget = 108) => {
  let w = 0
  let out = ''
  for (const ch of text) {
    const next = w + (CJK.test(ch) ? 2 : 1)
    if (next > budget) return `${out.trimEnd()}…`
    w = next
    out += ch
  }
  return out
}

function Card({
  tag,
  title,
  size,
  titleFont,
  kicker,
  meta,
  sfx,
  textWidth,
  avatarHeight,
  focusLines,
}: {
  tag: string
  title: string
  size: number
  titleFont?: string
  kicker?: string
  meta?: string
  sfx?: string
  textWidth: number
  avatarHeight: number
  focusLines: boolean
}) {
  return (
    <div
      style={{
        width: OG_WIDTH,
        height: OG_HEIGHT,
        background: PAPER,
        color: INK,
        padding: 26,
        display: 'flex',
        fontFamily: 'Chill Round Gothic',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          position: 'relative',
          overflow: 'hidden',
          border: `10px solid ${INK}`,
          background: PAPER,
        }}
      >
        {focusLines ? (
          <div
            style={{
              display: 'flex',
              position: 'absolute',
              left: 0,
              top: 0,
              width: '100%',
              height: '100%',
              backgroundImage: `repeating-conic-gradient(from 0deg at 74% 44%, rgba(28,26,23,0) 0deg 4.4deg, rgba(28,26,23,0.13) 4.4deg 5deg)`,
            }}
          />
        ) : (
          <div
            style={{
              display: 'flex',
              position: 'absolute',
              left: 0,
              top: 0,
              width: '100%',
              height: '100%',
              backgroundImage: `radial-gradient(${INK} 1.7px, rgba(28,26,23,0) 1.7px)`,
              backgroundSize: '16px 16px',
              opacity: 0.16,
            }}
          />
        )}

        <div
          style={{
            display: 'flex',
            position: 'absolute',
            left: -10,
            top: -10,
            background: INK,
            color: PAPER,
            alignItems: 'center',
            padding: '9px 24px',
            fontWeight: 700,
            fontSize: 27,
            lineHeight: 1.35,
            letterSpacing: '0.08em',
          }}
        >
          {tag}
        </div>

        {sfx ? (
          <div
            style={{
              display: 'flex',
              position: 'absolute',
              right: 44,
              top: 26,
              fontWeight: 900,
              fontSize: 76,
              color: PAPER,
              letterSpacing: '0.04em',
              transform: 'rotate(8deg)',
              textShadow: outline(7, INK),
            }}
          >
            {sfx}
          </div>
        ) : null}

        <div
          style={{
            display: 'flex',
            flex: 1,
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '92px 60px 44px',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              width: textWidth,
            }}
          >
            <div
              style={{
                display: 'block',
                fontFamily: titleFont ?? 'Chill Round Gothic',
                fontWeight: 900,
                fontSize: size,
                lineHeight: 1.18,
                letterSpacing: '-0.01em',
                overflowWrap: 'break-word',
                textShadow: outline(4, PAPER),
              }}
            >
              {title}
            </div>

            {kicker ? (
              <div
                style={{
                  display: 'flex',
                  marginTop: 22,
                  fontWeight: 700,
                  fontSize: 34,
                  letterSpacing: '0.28em',
                  textShadow: outline(4, PAPER),
                }}
              >
                {kicker}
              </div>
            ) : null}
          </div>

          <img src={avatarSticker} height={avatarHeight} style={{ flexShrink: 0 }} alt="" />
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: INK,
            color: PAPER,
            padding: '0 34px',
            height: 74,
          }}
        >
          <div
            style={{
              display: 'flex',
              fontFamily: 'Maple Mono',
              fontSize: 26,
              letterSpacing: '0.14em',
            }}
          >
            {meta ? `${site.domain}  ·  ${meta}` : site.domain}
          </div>
          <div style={{ display: 'flex', fontSize: 26, letterSpacing: '0.14em' }}>つづく →</div>
        </div>
      </div>
    </div>
  )
}

export const HomeOG = () => (
  <Card
    tag="序章『自己紹介』"
    title={site.name}
    size={96}
    titleFont="Maple Mono"
    kicker="主人公"
    sfx="ドン!!"
    textWidth={620}
    avatarHeight={286}
    focusLines
  />
)

export const OpenSourceOG = () => (
  <Card
    tag="OPEN SOURCE 編『武者修行』"
    title="武者修行"
    size={104}
    kicker="OPEN SOURCE"
    textWidth={620}
    avatarHeight={232}
    focusLines
  />
)

export const PostOG = ({ title, epNo, meta }: { title: string; epNo?: number; meta?: string }) => {
  const headline = clampTitle(title)

  return (
    <Card
      tag={epNo ? `第 ${epNo} 話` : '読み物'}
      title={headline}
      size={titleSize(headline)}
      meta={meta}
      textWidth={700}
      avatarHeight={188}
      focusLines={false}
    />
  )
}
