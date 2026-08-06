import structural700Url from '../fonts/og/structural-700.ttf?inline'
import avatarSticker from '../../public/stickers/avatar.png?inline'
import site from './site.json'

const PAPER = '#fefcf9'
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
]

const CJK = /[　-ヿ㐀-鿿豈-﫿＀-￯]/

const visualWidth = (text: string) => [...text].reduce((n, ch) => n + (CJK.test(ch) ? 2 : 1), 0)

const postTitleSize = (text: string) => {
  const width = visualWidth(text)
  if (width <= 40) return 100
  if (width <= 72) return 80
  return 64
}

function Card({ text, size }: { text: string; size: number }) {
  return (
    <div
      style={{
        width: OG_WIDTH,
        height: OG_HEIGHT,
        background: PAPER,
        color: INK,
        padding: '64px 92px 96px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        fontFamily: 'Chill Round Gothic',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <img src={avatarSticker} height={132} alt="" />
      </div>

      <div
        style={{
          display: 'block',
          maxWidth: 1000,
          fontSize: size,
          fontWeight: 700,
          lineHeight: 1.16,
          letterSpacing: '-0.02em',
          lineClamp: size >= 100 ? 2 : size >= 80 ? 3 : 4,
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

export const HomeOG = () => <Card text={site.name} size={128} />

export const OpenSourceOG = () => <Card text="武者修行" size={112} />

export const PostOG = ({ title }: { title: string }) => {
  const headline = title.trim()
  return <Card text={headline} size={postTitleSize(headline)} />
}
