'use client'

import { useState, useRef, useCallback, useEffect } from 'react'

interface OGData {
  title?: string
  description?: string
  image?: string
  favicon?: string
}

const ogCache = new Map<string, OGData>()

interface LinkPreviewProps {
  href: string
  children: React.ReactNode
}

export function LinkPreview({ href, children }: LinkPreviewProps) {
  const [visible, setVisible] = useState(false)
  const [ogData, setOgData] = useState<OGData | null>(ogCache.get(href) ?? null)
  const [loading, setLoading] = useState(!ogCache.has(href))
  const showTimer = useRef<ReturnType<typeof setTimeout>>(null)
  const hideTimer = useRef<ReturnType<typeof setTimeout>>(null)
  const fetched = useRef(ogCache.has(href))

  useEffect(() => {
    if (!visible || fetched.current) return
    fetched.current = true

    fetch(`/api/og?url=${encodeURIComponent(href)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: OGData | null) => {
        if (data) {
          ogCache.set(href, data)
          setOgData(data)
        }
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [visible, href])

  const show = useCallback(() => {
    if (hideTimer.current) clearTimeout(hideTimer.current)
    showTimer.current = setTimeout(() => setVisible(true), 300)
  }, [])

  const hide = useCallback(() => {
    if (showTimer.current) clearTimeout(showTimer.current)
    hideTimer.current = setTimeout(() => setVisible(false), 100)
  }, [])

  return (
    <span className="relative inline">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={show}
        onMouseLeave={hide}
        onFocus={show}
        onBlur={hide}
      >
        {children}
      </a>
      {visible && (
        <span
          className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 z-50 pointer-events-auto animate-[preview-in_150ms_ease-out]"
          onMouseEnter={show}
          onMouseLeave={hide}
        >
          <span className="block w-72 bg-background border border-foreground/10 shadow-lg overflow-hidden not-prose">
            {/* OG image */}
            {ogData?.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={ogData.image}
                alt=""
                className="block w-full aspect-[1.91/1] object-cover"
              />
            )}
            {/* Meta */}
            <span className="block px-3 py-2">
              {loading ? (
                <span className="block space-y-1.5">
                  <span className="block h-3 w-3/4 bg-foreground/5 animate-pulse" />
                  <span className="block h-3 w-full bg-foreground/5 animate-pulse" />
                </span>
              ) : (
                <>
                  {ogData?.title && (
                    <span className="block text-xs font-medium text-foreground line-clamp-1">
                      {ogData.title}
                    </span>
                  )}
                  {ogData?.description && (
                    <span className="block text-xs text-muted-foreground line-clamp-2 leading-relaxed mt-0.5">
                      {ogData.description}
                    </span>
                  )}
                </>
              )}
            </span>
          </span>
        </span>
      )}
    </span>
  )
}
