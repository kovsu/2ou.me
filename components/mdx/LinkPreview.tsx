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
          className="pointer-events-auto absolute bottom-full left-1/2 z-50 mb-2 -translate-x-1/2"
          onMouseEnter={show}
          onMouseLeave={hide}
        >
          <span className="not-prose block w-72 animate-[link-preview-in_140ms_ease-out] overflow-hidden rounded-surface border border-border bg-surface">
            {/* OG image */}
            {ogData?.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={ogData.image}
                alt=""
                className="block aspect-[1.91/1] w-full !rounded-none object-cover !outline-none"
              />
            )}
            {/* Meta */}
            <span className="block px-3 py-2">
              {loading ? (
                <span className="block space-y-1.5">
                  <span className="block h-3 w-3/4 animate-pulse bg-border" />
                  <span className="block h-3 w-full animate-pulse bg-border" />
                </span>
              ) : (
                <>
                  {ogData?.title && (
                    <span className="block line-clamp-1 text-copy-13 font-medium text-foreground">
                      {ogData.title}
                    </span>
                  )}
                  {ogData?.description && (
                    <span className="mt-0.5 block line-clamp-2 text-copy-13 text-muted-foreground">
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
