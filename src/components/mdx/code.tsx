import { Check, Copy } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Children, useEffect, useId, useRef, useState } from 'react'
import type { ComponentPropsWithoutRef, KeyboardEvent, ReactNode, RefObject } from 'react'

const MOTION_EASE = [0.16, 1, 0.3, 1] as const
type CopyStatus = 'idle' | 'copied' | 'error'

function CopyButton({ target }: { target: RefObject<HTMLPreElement | null> }) {
  const [status, setStatus] = useState<CopyStatus>('idle')
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(
    () => () => {
      if (resetTimer.current) clearTimeout(resetTimer.current)
    },
    [],
  )

  const updateStatus = (next: Exclude<CopyStatus, 'idle'>) => {
    if (resetTimer.current) clearTimeout(resetTimer.current)
    setStatus(next)
    resetTimer.current = setTimeout(() => setStatus('idle'), 1600)
  }

  async function copy() {
    const text = target.current?.textContent ?? ''
    try {
      if (!text || !navigator.clipboard) throw new Error('Clipboard is unavailable')
      await navigator.clipboard.writeText(text)
      updateStatus('copied')
    } catch {
      updateStatus('error')
    }
  }

  const label = {
    idle: 'Copy code',
    copied: 'Code copied',
    error: 'Copy failed, try again',
  }[status]
  const visibleLabel = { idle: 'copy', copied: 'copied', error: 'retry' }[status]

  return (
    <>
      <button className="ccopy" type="button" onClick={copy} aria-label={label} data-state={status}>
        {status === 'copied' ? (
          <Check size={13} strokeWidth={1.75} aria-hidden="true" />
        ) : (
          <Copy size={13} strokeWidth={1.75} aria-hidden="true" />
        )}
        <span className="ccopy-label" aria-hidden="true">
          {visibleLabel}
        </span>
      </button>
      <span className="ccopy-status sr-only" role="status" aria-live="polite" aria-atomic="true">
        {status === 'idle' ? '' : label}
      </span>
    </>
  )
}

export function Pre({
  title,
  children,
  ...props
}: ComponentPropsWithoutRef<'pre'> & { title?: string }) {
  const ref = useRef<HTMLPreElement>(null)
  const headerTitle = title?.trim() || 'Code'

  return (
    <div className="codeblock">
      <div className="chead">
        <p className="cname">{headerTitle}</p>
        <CopyButton target={ref} />
      </div>
      <pre ref={ref} {...props}>
        {children}
      </pre>
    </div>
  )
}

export function CodeTabs({ labels, children }: { labels: string[]; children: ReactNode }) {
  const [active, setActive] = useState(0)
  const id = useId()
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const reducedMotion = useReducedMotion()
  const panels = Children.toArray(children).filter(
    (child) => typeof child !== 'string' || child.trim() !== '',
  )
  const activeIndex = labels.length === 0 ? 0 : Math.min(active, labels.length - 1)

  if (import.meta.env.DEV && panels.length !== labels.length) {
    console.warn(
      `[mdx] <CodeTabs> has ${labels.length} labels but ${panels.length} panels — every label needs exactly one code block.`,
    )
  }

  const focusTab = (index: number) => {
    if (labels.length === 0) return
    const next = (index + labels.length) % labels.length
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  const onKeyDown = (event: KeyboardEvent) => {
    const handlers: Record<string, () => void> = {
      ArrowRight: () => focusTab(activeIndex + 1),
      ArrowLeft: () => focusTab(activeIndex - 1),
      Home: () => focusTab(0),
      End: () => focusTab(labels.length - 1),
    }
    const handler = handlers[event.key]
    if (handler) {
      event.preventDefault()
      handler()
    }
  }

  const motionTransition = reducedMotion ? { duration: 0 } : { duration: 0.18, ease: MOTION_EASE }

  return (
    <div className="ctabs">
      {labels.length > 0 ? (
        <>
          <div className="ctabbar" role="tablist" onKeyDown={onKeyDown}>
            {labels.map((label, index) => {
              const selected = index === activeIndex
              return (
                <button
                  key={label}
                  ref={(el) => {
                    tabRefs.current[index] = el
                  }}
                  type="button"
                  role="tab"
                  id={`${id}-tab-${index}`}
                  aria-selected={selected}
                  aria-controls={`${id}-panel-${index}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(index)}
                >
                  <span className="ctablabel">{label}</span>
                  {selected ? (
                    <motion.span
                      className="ctabink"
                      aria-hidden="true"
                      layoutId={`${id}-active-tab`}
                      initial={false}
                      transition={motionTransition}
                    />
                  ) : null}
                </button>
              )
            })}
          </div>
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              className="ctabpanel"
              key={activeIndex}
              role="tabpanel"
              id={`${id}-panel-${activeIndex}`}
              aria-labelledby={`${id}-tab-${activeIndex}`}
              tabIndex={0}
              initial={reducedMotion ? false : { opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -5 }}
              transition={motionTransition}
            >
              {panels[activeIndex] ?? null}
            </motion.div>
          </AnimatePresence>
        </>
      ) : (
        <div className="ctabpanel">{panels[0] ?? null}</div>
      )}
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
  const accessibleTree = lines
    .map((line) => `${line.name || 'blank line'}, level ${line.depth + 1}`)
    .join('; ')

  return (
    <div className="codeblock filetree">
      <pre role="img" aria-label={`File tree: ${accessibleTree}`}>
        {lines.map((line, index) => (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: lines are derived in order and never reordered
            key={index}
            className={line.name.endsWith('/') ? 'ftdir' : 'ftfile'}
            data-depth={line.depth}
            style={{ paddingInlineStart: `${line.depth}rem` }}
          >
            {line.name || ' '}
          </span>
        ))}
      </pre>
    </div>
  )
}
