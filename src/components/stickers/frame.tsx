import type { ReactNode } from 'react'
import { motion, MotionConfig } from 'motion/react'

export function StickerFrame({
  name,
  i,
  tilt,
  scale = 1,
  onTap,
  children,
}: {
  name: string
  i: number
  tilt: number
  scale?: number
  onTap?: () => void
  children?: ReactNode
}) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className="stkitem"
        style={{ rotate: tilt }}
        initial={{ opacity: 0, y: 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ delay: 0.15 + i * 0.07, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        onClick={onTap}
      >
        <img
          src={`/stickers/${name}.png`}
          alt=""
          draggable={false}
          style={{ height: `calc(var(--stk-h) * ${scale})` }}
        />
        {children}
      </motion.div>
    </MotionConfig>
  )
}

export function fxDelay(burst: number) {
  return burst === 0 ? 1.0 : 0.05
}
