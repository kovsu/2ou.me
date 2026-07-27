import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { StickerFrame, fxDelay } from './frame'

export function BigbangSticker({ i }: { i: number }) {
  const reduced = useReducedMotion()
  const [burst, setBurst] = useState(0)

  const rays = (
    <svg viewBox="0 0 56 30" aria-hidden="true">
      <path d="M14,15 L7,7.5" />
      <path d="M28,10 L28,3" />
      <path d="M42,15 L49,7.5" />
    </svg>
  )

  return (
    <StickerFrame name="bigbang" i={i} tilt={3} onTap={() => setBurst((b) => b + 1)}>
      <span className="fx" aria-hidden="true" key={burst}>
        {reduced ? (
          <>
            <span className="fxp fx-halo" style={{ opacity: 0.55 }} />
            <span className="fxp fx-rays" style={{ opacity: 0.55, transform: 'scale(1.2)' }}>
              {rays}
            </span>
          </>
        ) : (
          <>
            <motion.span
              className="fxp fx-halo"
              initial={{ opacity: 0, scale: 0.3 }}
              whileInView={{ opacity: [0, 0.9, 0.55], scale: [0.3, 1.15, 1] }}
              viewport={{ once: true, amount: 1 }}
              transition={{
                delay: fxDelay(burst),
                duration: 1.2,
                times: [0, 0.4, 1],
                ease: 'easeOut',
              }}
            />
            <motion.span
              className="fxp fx-rays"
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: [0, 1, 0.55], scale: [0.6, 1.3, 1.2] }}
              viewport={{ once: true, amount: 1 }}
              transition={{
                delay: fxDelay(burst) + 0.12,
                duration: 1.1,
                times: [0, 0.4, 1],
                ease: 'easeOut',
              }}
            >
              {rays}
            </motion.span>
          </>
        )}
      </span>
    </StickerFrame>
  )
}
