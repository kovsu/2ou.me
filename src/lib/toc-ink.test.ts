import { describe, expect, it } from 'vitest'
import {
  INK_ENTER,
  INK_EXIT,
  INK_FULL,
  INK_HIDDEN,
  INK_INSTANT,
  INK_SWEPT,
  type InkPhase,
  inkClipPath,
  inkTransition,
  nextInkPhase,
} from './toc-ink'

/** `inset(top right bottom left)` → the two edges the sweep moves. */
function edges(clip: string) {
  const inner = clip.match(/inset\(([^)]*)\)/)?.[1]
  if (!inner) throw new Error(`not an inset(): ${clip}`)
  const parts = inner.trim().split(/\s+/)
  const pct = (v: string) => (v.endsWith('%') ? Number.parseFloat(v) : 0)
  const [, right, , left] = parts.length === 4 ? parts : [parts[0], parts[1], parts[0], parts[1]]
  return { right: pct(right), left: pct(left ?? '0') }
}

describe('ink geometry', () => {
  it('hides by holding the right edge at the far left', () => {
    expect(edges(INK_HIDDEN)).toEqual({ right: 100, left: 0 })
  })

  it('fills by running the right edge out, left edge untouched', () => {
    expect(edges(INK_FULL)).toEqual({ right: 0, left: 0 })
  })

  it('clears by running the left edge out, right edge untouched', () => {
    expect(edges(INK_SWEPT)).toEqual({ right: 0, left: 100 })
  })

  it('never moves an edge leftwards across the full cycle', () => {
    // hidden → in → out is the only sequence a row can paint. Each step must
    // move an edge rightwards (right inset shrinking, or left inset growing)
    // and never the reverse — that is what "the ink only travels right" means.
    const cycle: InkPhase[] = ['hidden', 'in', 'out']
    const seen = cycle.map((phase) => edges(inkClipPath(phase)))
    for (let i = 1; i < seen.length; i++) {
      expect(seen[i].right).toBeLessThanOrEqual(seen[i - 1].right)
      expect(seen[i].left).toBeGreaterThanOrEqual(seen[i - 1].left)
    }
  })
})

describe('nextInkPhase', () => {
  it('enters from rest', () => {
    expect(nextInkPhase('hidden', 'activate', true)).toBe('in')
  })

  it('leaves from filled', () => {
    expect(nextInkPhase('in', 'deactivate', false)).toBe('out')
  })

  it('queues a re-entry instead of reversing a running exit', () => {
    // The regression this suite exists for: interrupting `out` would animate
    // the left edge back towards 0, i.e. the ink growing leftwards.
    expect(nextInkPhase('out', 'activate', true)).toBe('out')
  })

  it('rests once the exit finishes and the pointer is gone', () => {
    expect(nextInkPhase('out', 'settled', false)).toBe('hidden')
    expect(nextInkPhase('hidden', 'resume', false)).toBe('hidden')
  })

  it('replays the queued re-entry only from the unpainted phase', () => {
    expect(nextInkPhase('out', 'settled', true)).toBe('hidden')
    expect(nextInkPhase('hidden', 'resume', true)).toBe('in')
  })

  it('does not resume from a painted phase', () => {
    expect(nextInkPhase('in', 'resume', true)).toBe('in')
    expect(nextInkPhase('out', 'resume', true)).toBe('out')
  })

  it('ignores a leave that arrives when nothing is painted', () => {
    expect(nextInkPhase('hidden', 'deactivate', false)).toBe('hidden')
    expect(nextInkPhase('out', 'deactivate', false)).toBe('out')
  })

  it('survives a rapid in/out/in burst without ever painting a reversal', () => {
    let phase: InkPhase = 'hidden'
    let active = false
    const painted: InkPhase[] = []
    const step = (event: Parameters<typeof nextInkPhase>[1], nowActive: boolean) => {
      active = nowActive
      phase = nextInkPhase(phase, event, active)
      painted.push(phase)
    }

    step('activate', true) // enter
    step('deactivate', false) // leave while filling
    step('activate', true) // re-enter mid-exit → must be queued
    expect(phase).toBe('out')

    step('settled', true) // exit finishes with the pointer still on the row
    expect(phase).toBe('hidden')
    step('resume', true)
    expect(phase).toBe('in')

    // `in` may only ever be entered from `hidden`, never straight from `out`.
    for (let i = 1; i < painted.length; i++) {
      if (painted[i] === 'in') expect(painted[i - 1]).not.toBe('out')
    }
  })
})

describe('inkTransition', () => {
  it('cuts instantly when the user asked for reduced motion', () => {
    expect(inkTransition('in', true)).toBe(INK_INSTANT)
    expect(inkTransition('out', true)).toBe(INK_INSTANT)
  })

  it('cuts instantly through the unpainted reset so the reset is invisible', () => {
    expect(inkTransition('hidden', false)).toBe(INK_INSTANT)
  })

  it('uses the directional curves otherwise', () => {
    expect(inkTransition('in', false)).toBe(INK_ENTER)
    expect(inkTransition('out', false)).toBe(INK_EXIT)
  })
})
