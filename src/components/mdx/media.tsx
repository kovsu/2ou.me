import type { ReactNode } from 'react'
import { useReducedMotion } from 'motion/react'

export function Figure({ src, alt, caption }: { src: string; alt?: string; caption?: string }) {
  return (
    <figure className="fig">
      <img src={src} alt={alt ?? ''} />
      {caption ? <figcaption className="cap">{caption}</figcaption> : null}
    </figure>
  )
}

export function Video({
  src,
  poster,
  caption,
  autoPlay = false,
}: {
  src: string
  poster?: string
  caption?: string
  autoPlay?: boolean
}) {
  const reducedMotion = useReducedMotion()
  const demo = autoPlay && reducedMotion === false

  return (
    <figure className="fig">
      <video
        src={src}
        poster={poster}
        controls={!demo}
        autoPlay={demo}
        muted={autoPlay}
        loop={demo}
        playsInline
        preload="metadata"
      />
      {caption ? <figcaption className="cap">{caption}</figcaption> : null}
    </figure>
  )
}

export function Compare({
  before,
  after,
  beforeLabel = 'Before',
  afterLabel = 'After',
  caption,
}: {
  before: string
  after: string
  beforeLabel?: string
  afterLabel?: string
  caption?: string
}) {
  const sides = [
    { src: before, label: beforeLabel },
    { src: after, label: afterLabel },
  ]

  return (
    <figure className="fig">
      <div className="cmp">
        {sides.map((side) => (
          <div key={side.label}>
            <img src={side.src} alt={side.label} />
            <p className="cmplabel">{side.label}</p>
          </div>
        ))}
      </div>
      {caption ? <figcaption className="cap">{caption}</figcaption> : null}
    </figure>
  )
}

export function ImageGallery({ children, caption }: { children: ReactNode; caption?: string }) {
  return (
    <figure className="fig">
      <div className="gal">{children}</div>
      {caption ? <figcaption className="cap">{caption}</figcaption> : null}
    </figure>
  )
}

export function GalleryImage({ src, alt }: { src: string; alt?: string }) {
  return <img className="galimg" src={src} alt={alt ?? ''} />
}

export function Polaroid({
  src,
  alt,
  caption,
  tilt = -2,
}: {
  src: string
  alt?: string
  caption?: string
  tilt?: number
}) {
  return (
    <figure className="pola" style={{ '--tilt': `${tilt}deg` } as React.CSSProperties}>
      <img src={src} alt={alt ?? ''} loading="lazy" decoding="async" />
      <figcaption>{caption ?? ''}</figcaption>
    </figure>
  )
}

export function Polaroids({ children }: { children: ReactNode }) {
  return <div className="polas">{children}</div>
}
