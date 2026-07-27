import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { StickerFrame, fxDelay } from './frame'

const HEART =
  'M8,12.5 C4.5,9 2,7 2.6,4.4 C3.1,2.4 5.8,1.9 8,3.9 C10.2,1.9 12.9,2.4 13.4,4.4 C14,7 11.5,9 8,12.5'

const LEFTS = ['32%', '58%', '44%']
const Y_ENDS = [-33, -41, -23]

export function HansoheeSticker({ i }: { i: number }) {
  const reduced = useReducedMotion()
  const [burst, setBurst] = useState(0)

  return (
    <StickerFrame name="hansohee" i={i} tilt={-3} onTap={() => setBurst((b) => b + 1)}>
      <span className="fx" aria-hidden="true" key={burst}>
        {[0, 1, 2].map((j) => {
          const xEnd = j % 2 ? 5 : -4
          const rot = -6 + j * 5
          const heart = (
            <svg className="fx-heart" viewBox="0 0 16 14" aria-hidden="true">
              <path d={HEART} />
            </svg>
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
                {heart}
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
              {heart}
            </motion.span>
          )
        })}
      </span>
    </StickerFrame>
  )
}
