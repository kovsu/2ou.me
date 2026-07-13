'use client'

import { useState } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react'
import { cn } from '@/lib/utils'
import {
  getScrubberHeight,
  MAX_VISIBLE_TICKS,
  SCRUBBER_POST_TICK_WIDTH,
  SCRUBBER_RIPPLE_GROW,
  SCRUBBER_RIPPLE_RADIUS,
  SCRUBBER_YEAR_TICK_WIDTH,
  selectVisibleTicks,
} from '@/lib/writingScrubber'

interface ScrubberItem {
  slug: string
  label: string
  newYear: boolean
}

function TickBar({
  pointerY,
  railHeight,
  reduced,
  base,
  position,
  className,
}: {
  pointerY: MotionValue<number>
  railHeight: MotionValue<number>
  reduced: boolean | null
  base: number
  position: number
  className?: string
}) {
  const target = useTransform<number, number>(
    [pointerY, railHeight],
    ([y, height]) => {
      const distance = Math.abs(y - (position / 100) * height)
      const ripple =
        Math.max(0, 1 - distance / SCRUBBER_RIPPLE_RADIUS) *
        SCRUBBER_RIPPLE_GROW
      return base + ripple
    },
  )
  const width = useSpring(target, { mass: 0.1, stiffness: 420, damping: 30 })

  return (
    <motion.span
      style={{ top: `${position}%`, width: reduced ? base : width }}
      className={cn(
        'absolute left-0 h-[3px] -translate-y-1/2 rounded-full',
        className,
      )}
    />
  )
}

export function WritingScrubber({ items }: { items: ScrubberItem[] }) {
  const scrubberHeight = getScrubberHeight(items.length)
  const pointerY = useMotionValue(Number.POSITIVE_INFINITY)
  const railHeight = useMotionValue(0)
  const reduced = useReducedMotion()
  // Slider position only; ticks render no selected state (feedback is the jump).
  const [inputIndex, setInputIndex] = useState(0)

  const visibleTicks = selectVisibleTicks(items, MAX_VISIBLE_TICKS)
  const inputItem = items[inputIndex] ?? items[0]

  return (
    <aside className="hidden md:block" aria-label="Timeline navigation">
      <div
        style={{ height: scrubberHeight }}
        className="sticky top-[clamp(14rem,20vh,19rem)] max-h-[calc(100dvh-16rem)] rounded-sm has-[:focus-visible]:ring-1 has-[:focus-visible]:ring-accent has-[:focus-visible]:ring-offset-4 has-[:focus-visible]:ring-offset-background"
        onPointerMove={(event) => {
          if (reduced) return

          const bounds = event.currentTarget.getBoundingClientRect()
          if (railHeight.get() !== bounds.height) railHeight.set(bounds.height)
          pointerY.set(event.clientY - bounds.top)
        }}
        onPointerLeave={() => {
          if (!reduced) pointerY.set(Number.POSITIVE_INFINITY)
        }}
      >
        {visibleTicks.map(({ item, position }) => (
          <TickBar
            key={item.slug}
            pointerY={pointerY}
            railHeight={railHeight}
            reduced={reduced}
            base={
              item.newYear
                ? SCRUBBER_YEAR_TICK_WIDTH
                : SCRUBBER_POST_TICK_WIDTH
            }
            position={position}
            className={item.newYear ? 'bg-accent/60' : 'bg-foreground/15'}
          />
        ))}

        {inputItem && (
          <input
            type="range"
            min={0}
            max={items.length - 1}
            step={1}
            value={inputIndex}
            aria-label="Timeline navigation"
            aria-orientation="vertical"
            aria-valuetext={inputItem.label}
            onChange={(event) => {
              const index = Number(event.currentTarget.value)
              const item = items[index]
              if (item) {
                setInputIndex(index)
                window.location.replace(`#${encodeURIComponent(item.slug)}`)
              }
            }}
            className="absolute inset-y-0 left-0 z-10 h-full w-8 cursor-pointer opacity-0 [writing-mode:vertical-lr]"
          />
        )}
      </div>
    </aside>
  )
}
