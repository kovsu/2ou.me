export const MIN_SCRUBBER_ITEMS = 4
export const MAX_VISIBLE_TICKS = 24
export const SCRUBBER_TICK_INTERVAL = 16
export const MAX_SCRUBBER_HEIGHT = 384
export const SCRUBBER_YEAR_TICK_WIDTH = 20
export const SCRUBBER_POST_TICK_WIDTH = 10
export const SCRUBBER_RIPPLE_RADIUS = 72
export const SCRUBBER_RIPPLE_GROW = 20

const MIN_SCRUBBER_HEIGHT =
  (MIN_SCRUBBER_ITEMS - 1) * SCRUBBER_TICK_INTERVAL

export function getScrubberHeight(itemCount: number) {
  const intervals = Math.max(0, Math.floor(itemCount) - 1)

  return Math.min(
    MAX_SCRUBBER_HEIGHT,
    Math.max(MIN_SCRUBBER_HEIGHT, intervals * SCRUBBER_TICK_INTERVAL),
  )
}

interface TimelineItem {
  newYear: boolean
}

export interface VisibleTick<T> {
  index: number
  item: T
  position: number
}

function sampleIndices(indices: number[], count: number) {
  if (count <= 0) return []
  if (count >= indices.length) return indices
  if (count === 1) return [indices[0]]

  return Array.from({ length: count }, (_, sampleIndex) => {
    const position = Math.round(
      (sampleIndex * (indices.length - 1)) / (count - 1),
    )
    return indices[position]
  })
}

export function selectVisibleTicks<T extends TimelineItem>(
  items: T[],
  limit = MAX_VISIBLE_TICKS,
): VisibleTick<T>[] {
  if (items.length === 0 || limit <= 0) return []

  const safeLimit = Math.min(items.length, Math.floor(limit))
  const allIndices = items.map((_, index) => index)

  if (items.length <= safeLimit) {
    return allIndices.map((index) => ({
      index,
      item: items[index],
      position: items.length === 1 ? 50 : (index / (items.length - 1)) * 100,
    }))
  }

  const priorityIndices = Array.from(
    new Set([
      0,
      items.length - 1,
      ...items.flatMap((item, index) => (item.newYear ? [index] : [])),
    ]),
  ).sort((a, b) => a - b)

  // sampleIndices keeps both endpoints, so first and last item always survive.
  const selected =
    priorityIndices.length >= safeLimit
      ? sampleIndices(priorityIndices, safeLimit)
      : [
          ...priorityIndices,
          ...sampleIndices(
            allIndices.filter((index) => !priorityIndices.includes(index)),
            safeLimit - priorityIndices.length,
          ),
        ]

  return selected
    .sort((a, b) => a - b)
    .map((index) => ({
      index,
      item: items[index],
      position: (index / (items.length - 1)) * 100,
    }))
}
