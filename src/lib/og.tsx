import font400Url from '@fontsource/recursive/files/recursive-latin-400-normal.woff?inline'
import font500Url from '@fontsource/recursive/files/recursive-latin-500-normal.woff?inline'
import avatarSticker from '../../public/stickers/avatar.png?inline'
import site from './site.json'

const BG = '#141416'
const INK = '#e8e7e3'
const CHALK_G = '#b3d6bb'

export const OG_WIDTH = 1200
export const OG_HEIGHT = 630

const decode = (dataUrl: string) => Buffer.from(dataUrl.split(',')[1], 'base64')

export const ogFonts = [
  { name: 'Recursive', data: decode(font400Url), weight: 400 as const, style: 'normal' as const },
  { name: 'Recursive', data: decode(font500Url), weight: 500 as const, style: 'normal' as const },
]

const CHALK = `data:image/svg+xml;base64,${Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="10" viewBox="0 0 120 10"><path d="M0,5 C18,2.6 36,7.6 60,5 C84,2.4 102,7.6 120,5" fill="none" stroke="${CHALK_G}" stroke-width="3.4" stroke-linecap="butt" opacity="0.92"/></svg>`,
).toString('base64')}`

function Card({ text, size }: { text: string; size: number }) {
  const words = text.trim().split(/\s+/)
  const last = words.length - 1

  return (
    <div
      style={{
        width: OG_WIDTH,
        height: OG_HEIGHT,
        background: BG,
        color: INK,
        padding: '64px 92px 96px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        fontFamily: 'Recursive',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <img src={avatarSticker} height={132} alt="" />
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          maxWidth: 1000,
          fontSize: size,
          fontWeight: 500,
          lineHeight: 1.16,
          letterSpacing: '-0.02em',
        }}
      >
        {words.map((word, i) => (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: words of a fixed string, never reordered
            key={i}
            style={{
              display: 'flex',

              paddingRight: i === last ? 0 : size * 0.26,
              paddingBottom: 14,
              backgroundImage: `url("${CHALK}")`,
              backgroundRepeat: 'repeat-x',
              backgroundPosition: '0 100%',
              backgroundSize: 'auto 10px',
            }}
          >
            {word}
          </span>
        ))}
      </div>
    </div>
  )
}

export const HomeOG = () => <Card text={site.author} size={128} />

export const PostOG = ({ title }: { title: string }) => (
  <Card text={title} size={title.length > 40 ? 82 : 100} />
)
