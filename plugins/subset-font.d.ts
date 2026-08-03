declare module 'subset-font' {
  export interface SubsetFontOptions {
    /** Output container. Defaults to the detected format of the input font. */
    targetFormat?: 'truetype' | 'woff' | 'woff2' | 'sfnt'
    /** `name` table IDs to keep beyond the ones harfbuzz retains by default. */
    preserveNameIds?: number[]
    /** Variable-font axis pins/ranges, e.g. `{ wght: 400 }` or `{ wght: [300, 700] }`. */
    variationAxes?: Record<string, number | { min: number; max: number; default?: number }>
    /** Skip harfbuzz layout closure — smaller output, but may drop contextual shaping. */
    noLayoutClosure?: boolean
  }

  /**
   * Subset `font` down to the glyphs required by `text`.
   * Throws if `text` is not a string, or if harfbuzz fails to initialise.
   */
  export default function subsetFont(
    font: Buffer | Uint8Array,
    text: string,
    options?: SubsetFontOptions,
  ): Promise<Buffer>
}
