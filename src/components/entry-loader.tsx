import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'

const PAGE_EASE = [0.76, 0, 0.24, 1] as const
const INK_EASE = [0.22, 1, 0.36, 1] as const
const MINIMUM_HOLD_MS = 180
const MAXIMUM_HOLD_MS = 8_000

type EntryWindow = Window & { __entryFallback?: number }

export function EntryLoader() {
  const reducedMotion = useReducedMotion()
  const [ready, setReady] = useState(false)
  const [done, setDone] = useState(false)

  const finish = () => {
    document.documentElement.removeAttribute('data-entry')
    setDone(true)
  }

  useEffect(() => {
    const entryWindow = window as EntryWindow
    if (entryWindow.__entryFallback !== undefined) {
      window.clearTimeout(entryWindow.__entryFallback)
      delete entryWindow.__entryFallback
    }

    if (!document.documentElement.hasAttribute('data-entry')) {
      setDone(true)
      return
    }

    if (reducedMotion) {
      document.documentElement.removeAttribute('data-entry')
      setDone(true)
      return
    }

    let cancelled = false
    let minimumTimer: number | undefined
    let fallbackTimer: number | undefined
    let removeLoadListener = () => {}

    const loadReady = new Promise<void>((resolve) => {
      if (document.readyState === 'complete') {
        resolve()
        return
      }

      const onLoad = () => resolve()
      window.addEventListener('load', onLoad, { once: true })
      removeLoadListener = () => window.removeEventListener('load', onLoad)
    })
    const fontsReady = document.fonts.ready.catch(() => undefined)
    const minimumHold = new Promise<void>((resolve) => {
      minimumTimer = window.setTimeout(resolve, MINIMUM_HOLD_MS)
    })
    const fallback = new Promise<void>((resolve) => {
      fallbackTimer = window.setTimeout(resolve, MAXIMUM_HOLD_MS)
    })

    Promise.race([Promise.all([loadReady, fontsReady, minimumHold]), fallback]).then(() => {
      if (!cancelled) setReady(true)
    })

    return () => {
      cancelled = true
      removeLoadListener()
      if (minimumTimer !== undefined) window.clearTimeout(minimumTimer)
      if (fallbackTimer !== undefined) window.clearTimeout(fallbackTimer)
    }
  }, [reducedMotion])

  if (done) return null

  return (
    <motion.div
      className="entryLoader"
      aria-hidden="true"
      initial={{ y: 0 }}
      animate={{ y: ready ? '-101%' : 0 }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : ready
            ? { duration: 0.48, ease: PAGE_EASE }
            : { duration: 0 }
      }
      onAnimationComplete={() => {
        if (ready) finish()
      }}
    >
      <div className="entryProof">
        <div className="entryMark">
          <motion.span
            className="entryMarkInk"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={reducedMotion ? { duration: 0 } : { duration: 0.14, ease: INK_EASE }}
          />
          <span className="entryMarkType" lang="ja">
            序
          </span>
        </div>
      </div>
    </motion.div>
  )
}
