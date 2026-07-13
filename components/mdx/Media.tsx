'use client'

import { useReducedMotion } from 'motion/react'

/*
 * Media furniture for articles. Both follow the image material rules:
 * 6px radius, one-pixel inset outline, no shadow, 12/18 muted caption.
 */

interface FigureProps {
  src: string
  alt?: string
  caption?: string
}

export function Figure({ src, alt, caption }: FigureProps) {
  return (
    <figure className="not-prose my-8">
      <img
        src={src}
        alt={alt || ''}
        className="mx-auto block h-auto max-w-full rounded-surface outline outline-1 -outline-offset-1 outline-foreground/10"
      />
      {caption ? (
        <figcaption className="mt-3 text-center text-[12px] leading-[18px] text-muted-foreground">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  )
}

interface VideoProps {
  src: string
  poster?: string
  caption?: string
  /** Demo mode: muted, looping, no controls. Otherwise a normal player. */
  autoPlay?: boolean
}

export function Video({ src, poster, caption, autoPlay = false }: VideoProps) {
  const reducedMotion = useReducedMotion()
  // Demo mode only runs once we know motion is welcome; reduced-motion
  // users get the poster frame and ordinary controls instead.
  const demo = autoPlay && reducedMotion === false

  return (
    <figure className="not-prose my-8">
      <video
        src={src}
        poster={poster}
        controls={!demo}
        autoPlay={demo}
        muted={autoPlay}
        loop={demo}
        playsInline
        preload="metadata"
        className="w-full rounded-surface outline outline-1 -outline-offset-1 outline-foreground/10"
      />
      {caption ? (
        <figcaption className="mt-3 text-center text-[12px] leading-[18px] text-muted-foreground">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  )
}
