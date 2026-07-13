'use client'

import * as runtime from 'react/jsx-runtime'
import {
  Children,
  cloneElement,
  ComponentPropsWithoutRef,
  isValidElement,
  memo,
  ReactNode,
  useMemo,
  useState,
} from 'react'
import { CarbonIcon } from '@/components/icons'
import { GitHubCard } from './GitHubCard'
import { LinkCard } from './LinkCard'
import { ImageGallery, GalleryImage } from './ImageGallery'
import { Callout } from './Callout'
import { CodeTabs } from './CodeTabs'
import { Compare } from './Compare'
import { BarChart, Stat, Stats } from './Data'
import { Details } from './Details'
import { Exchange, ExchangeTurn } from './Exchange'
import { FileTree } from './FileTree'
import { LinkPreview } from './LinkPreview'
import { Figure, Video } from './Media'
import { Quote } from './Quote'
import { Step, Steps } from './Steps'
import { Timeline, TimelineItem } from './Timeline'

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="ml-auto grid size-7 place-items-center rounded-surface text-white/40 transition-[color,opacity,background-color] duration-150 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:hover:bg-white/10 [@media(hover:hover)]:hover:text-white/80 [@media(hover:hover)]:group-hover:opacity-100 focus-visible:opacity-100"
      aria-label="Copy code"
    >
      {copied ? (
        <CarbonIcon name="checkmark" className="size-4 text-accent" />
      ) : (
        <CarbonIcon name="copy" className="size-4" />
      )}
    </button>
  )
}

type CodePreProps = ComponentPropsWithoutRef<'pre'> & {
  fileName?: ReactNode
}

function Pre({ children, fileName, ...props }: CodePreProps) {
  const [text, setText] = useState('')

  return (
    <figure data-rehype-pretty-code-figure="" className="group relative">
      <div className="code-block-header relative flex h-10 items-center border-b border-border px-3">
        <div
          aria-hidden
          className="code-window-controls flex items-center gap-1.5 opacity-80"
        >
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </div>
        {fileName ? (
          <span className="code-block-title pointer-events-none absolute inset-x-14 truncate text-center font-mono text-label-12 text-muted-foreground">
            {fileName}
          </span>
        ) : null}
        <CopyButton text={text} />
      </div>
      <pre
        ref={(node) => {
          if (node) setText(node.textContent || '')
        }}
        {...props}
      >
        {children}
      </pre>
    </figure>
  )
}

const mdxComponents = {
  GitHubCard,
  LinkCard,
  ImageGallery,
  GalleryImage,
  BarChart,
  Callout,
  CodeTabs,
  Compare,
  Details,
  Exchange,
  ExchangeTurn,
  Figure,
  FileTree,
  Quote,
  Stat,
  Stats,
  Step,
  Steps,
  Timeline,
  TimelineItem,
  Video,
  pre: Pre,
  a: ({ href, children, ...props }: ComponentPropsWithoutRef<'a'>) => {
    if (href && href.startsWith('http')) {
      return <LinkPreview href={href}>{children}</LinkPreview>
    }
    return <a href={href} {...props}>{children}</a>
  },
  table: (props: ComponentPropsWithoutRef<'table'>) => (
    <div className="overflow-x-auto">
      <table {...props} />
    </div>
  ),
  figure: ({ children, ...props }: ComponentPropsWithoutRef<'figure'>) => {
    const figureProps = props as { 'data-rehype-pretty-code-figure'?: string }
    if (figureProps['data-rehype-pretty-code-figure'] !== undefined) {
      const codeChildren = Children.toArray(children)
      const titleIndex = codeChildren.findIndex(
        (child) =>
          isValidElement<{
            'data-rehype-pretty-code-title'?: string
          }>(child) &&
          child.props['data-rehype-pretty-code-title'] !== undefined,
      )
      const titleElement = titleIndex >= 0 ? codeChildren[titleIndex] : null
      const fileName = isValidElement<{ children?: ReactNode }>(titleElement)
        ? titleElement.props.children
        : undefined

      return (
        <>
          {codeChildren.map((child, index) => {
            if (index === titleIndex) return null
            if (isValidElement<CodePreProps>(child) && child.type === Pre) {
              return cloneElement(child, { fileName })
            }
            return child
          })}
        </>
      )
    }
    return <figure {...props}>{children}</figure>
  },
}

function getMDXComponent(code: string) {
  const fn = new Function(code)
  return fn({ ...runtime }).default
}

interface MDXContentProps {
  code: string
  className?: string
}

const MDXRenderer = memo(function MDXRenderer({
  Component,
}: {
  Component: React.ComponentType<{ components: typeof mdxComponents }>
}) {
  return <Component components={mdxComponents} />
})

export function MDXContent({ code, className }: MDXContentProps) {
  const Component = useMemo(() => getMDXComponent(code), [code])

  if (!Component) {
    return <div className={className}>Failed to load content</div>
  }

  return (
    <div className={className}>
      <MDXRenderer Component={Component} />
    </div>
  )
}
