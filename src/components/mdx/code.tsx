import { Children, useRef, useState } from 'react'
import type { ComponentPropsWithoutRef, ReactNode, RefObject } from 'react'

function CopyButton({ target }: { target: RefObject<HTMLPreElement | null> }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    const text = target.current?.textContent ?? ''
    if (!text) return
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  return (
    <button className="ccopy" type="button" onClick={copy} aria-label="Copy code">
      {copied ? 'copied' : 'copy'}
    </button>
  )
}

export function Pre({
  title,
  children,
  ...props
}: ComponentPropsWithoutRef<'pre'> & { title?: string }) {
  const ref = useRef<HTMLPreElement>(null)

  return (
    <div className="codeblock">
      {title ? <p className="cname">{title}</p> : null}
      <CopyButton target={ref} />
      <pre ref={ref} {...props}>
        {children}
      </pre>
    </div>
  )
}

export function CodeTabs({ labels, children }: { labels: string[]; children: ReactNode }) {
  const [active, setActive] = useState(0)
  const panels = Children.toArray(children).filter(
    (child) => typeof child !== 'string' || child.trim() !== '',
  )

  return (
    <div className="ctabs">
      <div className="ctabbar" role="tablist">
        {labels.map((label, index) => (
          <button
            key={label}
            type="button"
            role="tab"
            aria-selected={index === active}
            onClick={() => setActive(index)}
          >
            {label}
          </button>
        ))}
      </div>
      {panels.map((panel, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: panels are a fixed, non-reordered list
        <div key={index} hidden={index !== active}>
          {panel}
        </div>
      ))}
    </div>
  )
}

export function FileTree({ children, value }: { children?: string; value?: string }) {
  const lines = String(value ?? children ?? '')
    .replace(/^\n+|\s+$/g, '')
    .split('\n')
    .map((line) => {
      const normalized = line.replace(/\t/g, '  ')
      const indent = normalized.match(/^ */)?.[0].length ?? 0
      return { depth: Math.floor(indent / 2), name: normalized.trimStart() }
    })

  return (
    <div className="codeblock filetree">
      <pre>
        {lines.map((line, index) => (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: lines are derived in order and never reordered
            key={index}
            className={line.name.endsWith('/') ? 'ftdir' : 'ftfile'}
            style={{ paddingInlineStart: `${line.depth}rem` }}
          >
            {line.name || ' '}
          </span>
        ))}
      </pre>
    </div>
  )
}
