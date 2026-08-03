/**
 * The ink block behind a 目次 row only ever travels rightwards.
 *
 * Entering, the right edge runs out to 100%. Leaving, the left edge follows it
 * out. Both ends of the journey paint nothing, which is what makes the reset
 * between them invisible — and that invisibility is the whole reason a re-entry
 * can be queued instead of interrupting the exit. Animating straight from a
 * half-swept band back to `full` would drag the left edge *leftwards*, which
 * reads as the ink reversing.
 */
export type InkPhase = 'hidden' | 'in' | 'out'

export const INK_HIDDEN = 'inset(0 100% 0 0)'
export const INK_FULL = 'inset(0 0% 0 0)'
export const INK_SWEPT = 'inset(0 0 0 100%)'

export const INK_ENTER = { duration: 0.26, ease: [0.22, 0.8, 0.22, 1] } as const
export const INK_EXIT = { duration: 0.2, ease: [0.32, 0, 0.67, 0] } as const
export const INK_INSTANT = { duration: 0 } as const

export type InkEvent = 'activate' | 'deactivate' | 'settled' | 'resume'

/**
 * @param active whether the pointer/focus is on the row at the moment the event
 *   is handled — only consulted when an exit finishes, to decide between
 *   resting and replaying.
 */
export function nextInkPhase(phase: InkPhase, event: InkEvent, active: boolean): InkPhase {
  switch (event) {
    case 'activate':
      // Mid-exit: record intent only. The replay is issued once `settled`
      // reports the band is off-screen.
      return phase === 'out' ? 'out' : 'in'
    case 'deactivate':
      return phase === 'in' ? 'out' : phase
    case 'settled':
      // Only the exit resolves to a resting state; an enter that finishes stays
      // put until the pointer actually leaves.
      return phase === 'out' ? 'hidden' : phase
    case 'resume':
      // Fired after every phase change. `hidden` is the only phase that paints
      // nothing, so it is the only safe place to honour a queued re-entry.
      return phase === 'hidden' && active ? 'in' : phase
  }
}

export const inkClipPath = (phase: InkPhase) =>
  phase === 'in' ? INK_FULL : phase === 'out' ? INK_SWEPT : INK_HIDDEN

export const inkTransition = (phase: InkPhase, reducedMotion: boolean | null) =>
  reducedMotion || phase === 'hidden' ? INK_INSTANT : phase === 'in' ? INK_ENTER : INK_EXIT
