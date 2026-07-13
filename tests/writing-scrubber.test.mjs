import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import {
  getScrubberHeight,
  MAX_SCRUBBER_HEIGHT,
  MAX_VISIBLE_TICKS,
  MIN_SCRUBBER_ITEMS,
  SCRUBBER_POST_TICK_WIDTH,
  SCRUBBER_RIPPLE_GROW,
  SCRUBBER_RIPPLE_RADIUS,
  SCRUBBER_TICK_INTERVAL,
  SCRUBBER_YEAR_TICK_WIDTH,
  selectVisibleTicks,
} from '../lib/writingScrubber.ts'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const read = (file) => readFileSync(join(root, file), 'utf8')

function makeItems(count, yearStarts = []) {
  const starts = new Set(yearStarts)

  return Array.from({ length: count }, (_, index) => ({
    slug: `post-${index}`,
    newYear: starts.has(index),
  }))
}

test('scrubber stays hidden until it can navigate a useful archive', () => {
  assert.equal(MIN_SCRUBBER_ITEMS, 4)
})

test('scrubber height keeps sparse archives compact and caps large archives', () => {
  assert.equal(SCRUBBER_TICK_INTERVAL, 16)
  assert.equal(getScrubberHeight(4), 48)
  assert.equal(getScrubberHeight(6), 80)
  assert.equal(getScrubberHeight(8), 112)
  assert.equal(getScrubberHeight(13), 192)
  assert.equal(getScrubberHeight(24), 368)
  assert.equal(getScrubberHeight(25), MAX_SCRUBBER_HEIGHT)
  assert.equal(getScrubberHeight(1_000), MAX_SCRUBBER_HEIGHT)
})

test('scrubber geometry keeps ticks restrained around the pointer', () => {
  assert.equal(SCRUBBER_YEAR_TICK_WIDTH, 20)
  assert.equal(SCRUBBER_POST_TICK_WIDTH, 10)
  assert.equal(SCRUBBER_RIPPLE_RADIUS, 72)
  assert.equal(SCRUBBER_RIPPLE_GROW, 20)
})

test('scrubber keeps a compact rail gutter and pointer hit strip', () => {
  const page = read('app/(site)/writing/page.tsx')
  const scrubber = read('components/WritingScrubber.tsx')

  assert.match(
    page,
    /md:grid-cols-\[2rem_minmax\(0,1fr\)\]\s+md:gap-6/,
  )
  assert.doesNotMatch(page, /md:grid-cols-\[3rem_|md:gap-10/)
  // Owner decision 2026-07-12: pointer cursor on the hit strip; the accent
  // focus ring is keyboard-only (:focus-visible), never on pointer clicks.
  assert.match(scrubber, /\bw-8\b[^'"]*cursor-pointer/)
  assert.doesNotMatch(scrubber, /cursor-ns-resize|cursor-default/)
  assert.match(scrubber, /has-\[:focus-visible\]:ring-1/)
  assert.doesNotMatch(scrubber, /focus-within:ring/)
  assert.doesNotMatch(scrubber, /\bw-14\b/)
})

test('small archives keep every item in order', () => {
  const items = makeItems(4, [0])
  const ticks = selectVisibleTicks(items)

  assert.deepEqual(ticks.map((tick) => tick.index), [0, 1, 2, 3])
  assert.deepEqual(ticks.map((tick) => Math.round(tick.position)), [0, 33, 67, 100])
})

test('large archives stay capped and preserve every year boundary', () => {
  const yearStarts = [0, 12, 24, 36, 48, 60, 72]
  const ticks = selectVisibleTicks(makeItems(80, yearStarts))
  const indices = ticks.map((tick) => tick.index)

  assert.equal(ticks.length, MAX_VISIBLE_TICKS)
  assert.equal(new Set(indices).size, MAX_VISIBLE_TICKS)
  assert.equal(indices[0], 0)
  assert.equal(indices.at(-1), 79)

  for (const index of yearStarts) {
    assert.ok(indices.includes(index), `missing year boundary ${index}`)
  }
})

test('year boundaries beyond the budget use deterministic representatives', () => {
  const items = makeItems(30, Array.from({ length: 30 }, (_, index) => index))
  const ticks = selectVisibleTicks(items)

  assert.equal(ticks.length, MAX_VISIBLE_TICKS)
  assert.equal(new Set(ticks.map((tick) => tick.index)).size, MAX_VISIBLE_TICKS)
  assert.equal(ticks[0].index, 0)
  assert.equal(ticks.at(-1).index, 29)
})
