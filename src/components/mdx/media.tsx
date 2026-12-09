import { X } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Children, Fragment, isValidElement, useEffect, useId, useRef, useState } from 'react'
import type {
  ComponentPropsWithoutRef,
  CSSProperties,
  KeyboardEvent,
  ReactElement,
  ReactNode,
} from 'react'
import sizes from 'virtual:image-meta'

export type Shot = 'detail' | 'normal' | 'wide' | 'full'

const MOTION_EASE = [0.16, 1, 0.3, 1] as const

export function intrinsic(src: string) {
  const size = sizes[src]
  return size ? { width: size[0], height: size[1] } : {}
}

function warnMissingAlt(component: string, src: string, alt?: string) {
  if (import.meta.env.DEV && !alt) {
    console.warn(`[mdx] <${component} src="${src}"> is missing alt text.`)
  }
}

export function Figure({
  src,
  alt,
  caption,
  size = 'normal',
  priority = false,
  focus,
  imageProps,
}: {
  src: string
  alt?: string
  caption?: string
  size?: Shot
  priority?: boolean
  focus?: CSSProperties['objectPosition']
  imageProps?: Omit<ComponentPropsWithoutRef<'img'>, 'src' | 'alt' | 'title'>
}) {
  warnMissingAlt('Figure', src, alt)
  const { style: imageStyle, loading, decoding, ...restImageProps } = imageProps ?? {}
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <figure className="fig" data-shot={size}>
      <button
        type="button"
        className="figTrigger"
        onClick={() => setOpen(true)}
        aria-label={alt ? `Enlarge image: ${alt}` : 'Enlarge image'}
      >
        <img
          {...intrinsic(src)}
          {...restImageProps}
          src={src}
          alt={alt ?? ''}
          style={focus ? { ...imageStyle, objectPosition: focus } : imageStyle}
          loading={priority ? 'eager' : (loading ?? 'lazy')}
          decoding={priority ? 'sync' : (decoding ?? 'async')}
        />
      </button>
      {caption ? <figcaption className="cap">{caption}</figcaption> : null}
      {open ? (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={alt || caption || 'Image preview'}
          onClick={(event) => {
            if (event.target === event.currentTarget) setOpen(false)
          }}
          onKeyDown={(event) => {
            if (event.key === 'Escape') setOpen(false)
          }}
        >
          <button
            type="button"
            className="lightboxClose"
            aria-label="Close image preview"
            onClick={() => setOpen(false)}
          >
            <X size={18} strokeWidth={1.75} aria-hidden="true" />
          </button>
          <div className="lightboxBody">
            <img src={src} alt={alt ?? ''} />
            {caption ? <p className="lightboxCap">{caption}</p> : null}
          </div>
        </div>
      ) : null}
    </figure>
  )
}

/** A run of 2–4 shots read as one beat: side by side on desktop, stacked in reading order below. */
export function Sequence({
  children,
  caption,
  size = 'wide',
}: {
  children: ReactNode
  caption?: string
  size?: Shot
}) {
  return (
    <figure className="seq" data-shot={size}>
      <div className="seqrow">{children}</div>
      {caption ? <figcaption className="cap">{caption}</figcaption> : null}
    </figure>
  )
}

export type VideoTrack = {
  src: string
  kind: 'subtitles' | 'captions' | 'descriptions' | 'chapters' | 'metadata'
  srcLang?: string
  label?: string
  default?: boolean
}

export function Video({
  src,
  poster,
  caption,
  autoPlay = false,
  size = 'normal',
  label,
  tracks = [],
}: {
  src: string
  poster?: string
  caption?: string
  autoPlay?: boolean
  size?: Shot
  label?: string
  tracks?: VideoTrack[]
}) {
  const reducedMotion = useReducedMotion()
  const demo = autoPlay && reducedMotion === false

  return (
    <figure className="fig" data-shot={size}>
      <video
        src={src}
        poster={poster}
        {...(poster ? intrinsic(poster) : {})}
        controls
        autoPlay={demo}
        muted={autoPlay}
        loop={demo}
        playsInline
        preload="metadata"
        aria-label={label}
      >
        {tracks.map((track) => (
          <track
            key={`${track.kind}-${track.srcLang ?? ''}-${track.src}`}
            src={track.src}
            kind={track.kind}
            srcLang={track.srcLang}
            label={track.label}
            default={track.default}
          />
        ))}
        Your browser does not support this video. <a href={src}>Open the video file.</a>
      </video>
      {caption ? <figcaption className="cap">{caption}</figcaption> : null}
    </figure>
  )
}

export function Compare({
  before,
  after,
  beforeLabel = 'Before',
  afterLabel = 'After',
  beforeAlt,
  afterAlt,
  caption,
  size = 'wide',
}: {
  before: string
  after: string
  beforeLabel?: string
  afterLabel?: string
  beforeAlt?: string
  afterAlt?: string
  caption?: string
  size?: Shot
}) {
  const [position, setPosition] = useState(50)
  const [dragging, setDragging] = useState(false)
  const reducedMotion = useReducedMotion()
  const transition =
    reducedMotion || dragging ? { duration: 0 } : { duration: 0.18, ease: MOTION_EASE }

  return (
    <figure className="fig" data-shot={size}>
      <div className="cmp">
        <div className="cmpframe" style={{ '--compare-position': `${position}%` } as CSSProperties}>
          <img
            className="cmpbefore"
            src={before}
            alt={beforeAlt ?? beforeLabel}
            {...intrinsic(before)}
            loading="lazy"
            decoding="async"
          />
          <motion.div
            className="cmpafter"
            initial={false}
            animate={{ x: `${position - 100}%` }}
            transition={transition}
          >
            <motion.img
              src={after}
              alt={afterAlt ?? afterLabel}
              {...intrinsic(after)}
              loading="lazy"
              decoding="async"
              initial={false}
              animate={{ x: `${100 - position}%` }}
              transition={transition}
            />
          </motion.div>
          <input
            className="cmpslider"
            type="range"
            min={0}
            max={100}
            step={1}
            value={position}
            aria-label={`Reveal ${afterLabel} over ${beforeLabel}`}
            aria-valuetext={`${position}% ${afterLabel}`}
            onChange={(event) => setPosition(Number(event.currentTarget.value))}
            onPointerDown={() => setDragging(true)}
            onPointerUp={() => setDragging(false)}
            onPointerCancel={() => setDragging(false)}
            onBlur={() => setDragging(false)}
          />
        </div>
        <div className="cmplabels" aria-hidden="true">
          <span className="cmplabel">{afterLabel}</span>
          <span className="cmplabel">{beforeLabel}</span>
        </div>
      </div>
      {caption ? <figcaption className="cap">{caption}</figcaption> : null}
    </figure>
  )
}

export function ImageGallery({
  children,
  caption,
  size = 'wide',
}: {
  children: ReactNode
  caption?: string
  size?: Shot
}) {
  const flattenItems = (value: ReactNode, prefix = ''): ReactElement[] => {
    const result: ReactElement[] = []
    Children.forEach(value, (child, childIndex) => {
      if (!isValidElement<{ children?: ReactNode }>(child)) return
      const itemKey = `${prefix}${childIndex}`
      if (child.type === Fragment) {
        result.push(...flattenItems(child.props.children, `${itemKey}.`))
        return
      }
      result.push(<Fragment key={itemKey}>{child}</Fragment>)
    })
    return result
  }
  const items = flattenItems(children)
  const [index, setIndex] = useState(0)
  const galleryId = useId()
  const galleryRef = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()
  const total = items.length
  const activeIndex = total === 0 ? 0 : Math.min(index, total - 1)

  const goTo = (next: number) => {
    const viewport = galleryRef.current
    if (!viewport || total === 0) return
    const targetIndex = Math.min(total - 1, Math.max(0, next))
    const target = viewport.children[targetIndex] as HTMLElement | undefined
    if (!target) return

    setIndex(targetIndex)
    viewport.scrollTo({
      left: target.offsetLeft - (viewport.clientWidth - target.offsetWidth) / 2,
      behavior: reducedMotion ? 'auto' : 'smooth',
    })
  }

  const syncIndex = (viewport: HTMLElement) => {
    const center = viewport.scrollLeft + viewport.clientWidth / 2
    let closestIndex = 0
    let closestDistance = Number.POSITIVE_INFINITY

    for (const [itemIndex, item] of Array.from(viewport.children).entries()) {
      const element = item as HTMLElement
      const distance = Math.abs(element.offsetLeft + element.offsetWidth / 2 - center)
      if (distance < closestDistance) {
        closestIndex = itemIndex
        closestDistance = distance
      }
    }

    setIndex(closestIndex)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    const handlers: Record<string, () => void> = {
      ArrowLeft: () => goTo(activeIndex - 1),
      ArrowRight: () => goTo(activeIndex + 1),
      Home: () => goTo(0),
      End: () => goTo(total - 1),
    }
    const handler = handlers[event.key]
    if (!handler) return
    event.preventDefault()
    handler()
  }

  const current = total === 0 ? '00' : String(activeIndex + 1).padStart(2, '0')
  const count = String(total).padStart(2, '0')

  return (
    <figure className="fig" data-shot={size}>
      <div className="galwrap">
        <section
          ref={galleryRef}
          id={galleryId}
          className="gal"
          data-count={total}
          data-overflow={total > 4 ? '' : undefined}
          aria-roledescription="carousel"
          aria-label="Image gallery"
          // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrollable gallery must be keyboard-reachable
          tabIndex={0}
          onKeyDown={onKeyDown}
          onScroll={(event) => syncIndex(event.currentTarget)}
        >
          {items}
        </section>
        <div className="galnav">
          <button
            className="galprev"
            type="button"
            aria-label="Previous image"
            aria-controls={galleryId}
            disabled={activeIndex === 0 || total < 2}
            onClick={() => goTo(activeIndex - 1)}
          >
            <span aria-hidden="true">←</span>
          </button>
          <span className="galcount" aria-live="polite" aria-atomic="true">
            {current} / {count}
          </span>
          <button
            className="galnext"
            type="button"
            aria-label="Next image"
            aria-controls={galleryId}
            disabled={activeIndex >= total - 1 || total < 2}
            onClick={() => goTo(activeIndex + 1)}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
      {caption ? <figcaption className="cap">{caption}</figcaption> : null}
    </figure>
  )
}

export function GalleryImage({ src, alt }: { src: string; alt?: string }) {
  warnMissingAlt('GalleryImage', src, alt)
  return (
    <img
      className="galimg"
      src={src}
      alt={alt ?? ''}
      {...intrinsic(src)}
      loading="lazy"
      decoding="async"
    />
  )
}
