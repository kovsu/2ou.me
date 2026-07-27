import type { ComponentPropsWithoutRef, ComponentType } from 'react'
import { Callout } from './callout'
import {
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
import { Compare, Figure, GalleryImage, ImageGallery, Polaroid, Polaroids, Video } from './media'
import { GitHubCard, LinkCard } from './refs'
import { ChalkCircle, ChalkUnderline } from '../chalk'

function Anchor({ href, children, ...props }: ComponentPropsWithoutRef<'a'>) {
  const external = Boolean(href && /^https?:\/\//.test(href))
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...props}
    >
      {children}
    </a>
  )
}

function Table(props: ComponentPropsWithoutRef<'table'>) {
  return (
    <div className="tablewrap">
      <table {...props} />
    </div>
  )
}

// biome-ignore lint/suspicious/noExplicitAny: MDX component map takes arbitrary prop shapes
export const mdxComponents: Record<string, ComponentType<any>> = {
  BarChart,
  Callout,
  ChalkCircle,
  ChalkUnderline,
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
  Polaroid,
  Polaroids,
  LinkCard,
  Quote,
  Stat,
  Stats,
  Step,
  Steps,
  Timeline,
  TimelineItem,
  Video,
  a: Anchor,
  pre: Pre,
  table: Table,
}
