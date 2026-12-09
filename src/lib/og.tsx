import geistUrl from '../fonts/og/geist.ttf?inline'
import structural700Url from '../fonts/og/structural-700.ttf?inline'
import avatarSticker from '../../public/stickers/avatar.png?inline'
import site from './site.json'

const BG = '#0a0a0a'
const INK = '#ededed'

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
    name: 'Geist',
    data: decode(geistUrl),
    weight: 600 as const,
    style: 'normal' as const,
  },
  {
    name: 'Chill Round Gothic',
    data: decode(structural700Url),
    weight: 700 as const,
    style: 'normal' as const,
  },
]

const CJK = /[　-ヿ㐀-鿿豈-﫿＀-￯]/

const visualWidth = (text: string) => [...text].reduce((n, ch) => n + (CJK.test(ch) ? 2 : 1), 0)

const postTitleSize = (text: string) => {
  const width = visualWidth(text)
  if (width <= 40) return 88
  if (width <= 72) return 72
  return 58
}

function Card({ text, size }: { text: string; size: number }) {
  return (
    <div
      style={{
        position: 'relative',
        width: OG_WIDTH,
        height: OG_HEIGHT,
        backgroundColor: BG,
        color: INK,
        padding: '72px 88px 96px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
        fontFamily: 'Geist, Chill Round Gothic',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: -110,
          right: -40,
          width: 320,
          height: 320,
          borderRadius: 999,
          background: 'rgba(230, 236, 255, 0.16)',
          filter: 'blur(88px)',
        }}
      />
      <div style={{ position: 'relative', display: 'flex', justifyContent: 'flex-end' }}>
        <img src={avatarSticker} width={88} height={88} alt="" style={{ borderRadius: 999 }} />
      </div>

      <div
        style={{
          position: 'relative',
          display: 'block',
          maxWidth: 1020,
          fontSize: size,
          fontWeight: 600,
          lineHeight: 1.12,
          letterSpacing: '-0.03em',
          lineClamp: size >= 88 ? 2 : size >= 72 ? 3 : 4,
          overflow: 'hidden',
          overflowWrap: 'break-word',
          textOverflow: 'ellipsis',
        }}
      >
        {text.trim()}
      </div>
    </div>
  )
}

export const HomeOG = () => <Card text={site.name} size={112} />

export const PostOG = ({ title }: { title: string; date?: string }) => {
  const headline = title.trim()
  return <Card text={headline} size={postTitleSize(headline)} />
}
