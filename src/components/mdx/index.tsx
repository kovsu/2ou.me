import type { ComponentPropsWithoutRef, ComponentType } from 'react'
import { Callout } from './callout'
import {
  Aside,
  Details,
  Exchange,
  ExchangeTurn,
  Quote,
  Step,
  Steps,
  Timeline,
  TimelineItem,
} from './blocks'
import { CodeTabs, FileTree, Pre } from './code'
import { BarChart, Stat, Stats } from './data'
import { Compare, Figure, GalleryImage, ImageGallery, Sequence, Video, intrinsic } from './media'
import { PrettierPassDemo, SemicolonMatrixDemo, StyleBoundaryDemo } from './prettier-demos'
import { GitHubCard, LinkCard, ReferenceEntry, ReferenceList } from './refs'

function Anchor({ href, children, ...props }: ComponentPropsWithoutRef<'a'>) {
  const external = Boolean(href && /^https?:\/\//.test(href))
  return (
    <a
      href={href}
      data-external={external ? '' : undefined}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...props}
    >
      {children}
    </a>
  )
}

function Table(props: ComponentPropsWithoutRef<'table'>) {
  return (
    // biome-ignore lint/a11y/noNoninteractiveTabindex: a horizontally scrollable region must be keyboard-reachable (WCAG 2.1.1)
    <section className="tablewrap" tabIndex={0} aria-label="Table, scrollable horizontally">
      <table {...props} />
    </section>
  )
}

type MarkdownImageProps = ComponentPropsWithoutRef<'img'> & {
  'data-mdx-block-image'?: string | boolean
}

/** Lone Markdown images become figures; images mixed into prose remain valid inline images. */
function Img({
  src,
  alt,
  title,
  'data-mdx-block-image': blockImage,
  ...imageProps
}: MarkdownImageProps) {
  if (typeof src !== 'string') return null

  if (blockImage !== undefined) {
    return <Figure src={src} alt={alt ?? ''} caption={title ?? undefined} imageProps={imageProps} />
  }

  return <img {...intrinsic(src)} {...imageProps} src={src} alt={alt ?? ''} title={title} />
}

// biome-ignore lint/suspicious/noExplicitAny: MDX component map takes arbitrary prop shapes
export const mdxComponents: Record<string, ComponentType<any>> = {
  Aside,
  BarChart,
  Callout,
  CodeTabs,
  Compare,
  Details,
  Exchange,
  ExchangeTurn,
  Figure,
  FileTree,
  GalleryImage,
  GitHubCard,
  ImageGallery,
  LinkCard,
  PrettierPassDemo,
  ReferenceEntry,
  ReferenceList,
  Quote,
  SemicolonMatrixDemo,
  Sequence,
  Stat,
  Stats,
  Step,
  Steps,
  StyleBoundaryDemo,
  Timeline,
  TimelineItem,
  Video,
  a: Anchor,
  img: Img,
  pre: Pre,
  table: Table,
}
