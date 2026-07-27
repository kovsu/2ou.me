import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { StickerFrame, fxDelay } from './frame'

const LEFTS = ['32%', '58%', '44%']
const Y_ENDS = [-33, -41, -23]
const CHARS = ['♪', '♫', '♪']
const SIZES = [15, 17, 13]

export function RoraSticker({ i }: { i: number }) {
  const reduced = useReducedMotion()
  const [burst, setBurst] = useState(0)

  return (
    <StickerFrame name="rora" i={i} tilt={4} onTap={() => setBurst((b) => b + 1)}>
      <span className="fx" aria-hidden="true" key={burst}>
        {[0, 1, 2].map((j) => {
          const xEnd = j % 2 ? 5 : -4
          const rot = -6 + j * 5
          const note = (
            <span className="fx-note" style={{ fontSize: SIZES[j] }}>
              {CHARS[j]}
            </span>
          )
          if (reduced) {
            return (
              <span
                key={j}
                className="fxp"
                style={{
                  left: LEFTS[j],
                  transform: `translate(${xEnd}px, ${Y_ENDS[j]}px) rotate(${rot}deg) scale(0.95)`,
                }}
              >
                {note}
              </span>
            )
          }
          return (
            <motion.span
              key={j}
              className="fxp"
              style={{ left: LEFTS[j] }}
              initial={{ opacity: 0, y: 4, scale: 0.5, rotate: rot }}
              whileInView={{ opacity: 1, y: Y_ENDS[j], x: xEnd, scale: 0.95 }}
              viewport={{ once: true, amount: 1 }}
              transition={{
                delay: fxDelay(burst) + j * 0.22,
                duration: 1.3,
                ease: 'easeOut',
                opacity: { delay: fxDelay(burst) + j * 0.22, duration: 0.35, ease: 'linear' },
              }}
            >
              {note}
            </motion.span>
          )
        })}
      </span>
    </StickerFrame>
  )
}
