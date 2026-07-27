import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { StickerFrame, fxDelay } from './frame'

const AURA_OUT =
  'M14,40 C12,34 10,30 11,24 C13,27 14,24 14,17 L16,7 C17,13 18,15 19,19 L23,1 C24,9 25,12 27,15 L31,6 C32,13 32,16 33,20 C35,18 36,20 37,23 C38,28 36,33 34,40 C31,42 17,42 14,40 Z'
const AURA_IN =
  'M19,40 C18,35 17,31 18,27 L20,17 C21,22 22,24 23,26 L25,12 C26,19 27,22 28,24 L30,18 C31,23 31,27 30,32 C29,36 28,38 28,40 C25,41 21,41 19,40 Z'

export function VegetaSticker({ i }: { i: number }) {
  const reduced = useReducedMotion()
  const [burst, setBurst] = useState(0)

  const aura = (
    <svg className="fx-aura-svg" viewBox="0 0 48 42" aria-hidden="true">
      <path className="fa-out" d={AURA_OUT} />
      <path className="fa-in" d={AURA_IN} />
    </svg>
  )

  return (
    <StickerFrame name="saiyan" i={i} tilt={-4} scale={1.4} onTap={() => setBurst((b) => b + 1)}>
      <span className="fx" aria-hidden="true" key={burst}>
        {reduced ? (
          <span className="fxp fx-aura" style={{ opacity: 0.92 }}>
            {aura}
          </span>
        ) : (
          <motion.span
            className="fxp fx-aura"
            style={{ transformOrigin: '50% 100%' }}
            initial={{ opacity: 0, scaleY: 0.2, scaleX: 0.7 }}
            whileInView={{
              opacity: [0, 1, 0.92],
              scaleY: [0.2, 1.1, 1],
              scaleX: [0.7, 1.04, 1],
            }}
            viewport={{ once: true, amount: 1 }}
            transition={{
              delay: fxDelay(burst),
              duration: 0.9,
              times: [0, 0.5, 1],
              ease: 'easeOut',
            }}
          >
            {aura}
          </motion.span>
        )}
      </span>
    </StickerFrame>
  )
}
