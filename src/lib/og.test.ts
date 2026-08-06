import { createElement } from 'react'
import { render } from 'takumi-js'
import { describe, expect, it } from 'vitest'
import { OG_HEIGHT, OG_WIDTH, PostOG, ogFonts } from './og'

const TITLE_SAFE_AREA_TOP = OG_HEIGHT - 96
const TITLE_ANCHOR_BAND_TOP = TITLE_SAFE_AREA_TOP - 40

describe('post Open Graph title fit', () => {
  it('anchors a pathological long title above the bottom safe area', async () => {
    const pixels = await render(createElement(PostOG, { title: 'W'.repeat(140) }), {
      width: OG_WIDTH,
      height: OG_HEIGHT,
      format: 'raw',
      fonts: ogFonts,
    })

    expect(pixels).toHaveLength(OG_WIDTH * OG_HEIGHT * 4)

    const rgba = new Uint8Array(pixels.buffer, pixels.byteOffset, pixels.byteLength)
    const background = rgba.slice(0, 4)
    expect([...background]).toEqual([254, 252, 249, 255])

    let titlePixels = 0
    let anchorPixels = 0
    for (let y = 200; y < TITLE_SAFE_AREA_TOP; y++) {
      for (let x = 0; x < 900; x++) {
        const offset = (y * OG_WIDTH + x) * 4
        if (
          rgba[offset] !== background[0] ||
          rgba[offset + 1] !== background[1] ||
          rgba[offset + 2] !== background[2] ||
          rgba[offset + 3] !== background[3]
        ) {
          titlePixels++
          if (y >= TITLE_ANCHOR_BAND_TOP) anchorPixels++
        }
      }
    }
    expect(titlePixels).toBeGreaterThan(0)
    expect(anchorPixels).toBeGreaterThan(0)

    let intrusion: { x: number; y: number } | undefined

    outer: for (let y = TITLE_SAFE_AREA_TOP; y < OG_HEIGHT; y++) {
      for (let x = 0; x < OG_WIDTH; x++) {
        const offset = (y * OG_WIDTH + x) * 4
        if (
          rgba[offset] !== background[0] ||
          rgba[offset + 1] !== background[1] ||
          rgba[offset + 2] !== background[2] ||
          rgba[offset + 3] !== background[3]
        ) {
          intrusion = { x, y }
          break outer
        }
      }
    }

    expect(intrusion).toBeUndefined()
  })
})
