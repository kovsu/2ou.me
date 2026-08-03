import { describe, expect, it } from 'vitest'
import { assertDate, assertSlug, isDraft, parseFrontmatter } from './frontmatter'

describe('isDraft', () => {
  it('treats a missing key as published', () => {
    expect(isDraft({})).toBe(false)
  })

  it('accepts real booleans', () => {
    expect(isDraft({ draft: true })).toBe(true)
    expect(isDraft({ draft: false })).toBe(false)
  })

  it('refuses a quoted boolean instead of silently hiding the post', () => {
    // `draft: "false"` used to be truthy-by-inequality and dropped the post
    // from the build with no output at all.
    expect(() => isDraft({ draft: 'false' }, 'post.mdx')).toThrow(/must be a boolean/)
    expect(() => isDraft({ draft: 'true' }, 'post.mdx')).toThrow(/must be a boolean/)
  })

  it('refuses other wrong types', () => {
    expect(() => isDraft({ draft: 0 })).toThrow(/must be a boolean/)
    expect(() => isDraft({ draft: null })).toThrow(/must be a boolean/)
  })

  it('names the offending file so the error is actionable', () => {
    expect(() => isDraft({ draft: 'false' }, 'content/writing/x.mdx')).toThrow(
      /content\/writing\/x\.mdx/,
    )
  })
})

describe('assertDate', () => {
  it('accepts a real calendar date', () => {
    expect(assertDate('2026-07-16', 'x.mdx')).toBe('2026-07-16')
  })

  it('rejects a date that does not exist', () => {
    expect(() => assertDate('2026-02-30', 'x.mdx')).toThrow(/not a real calendar date/)
    expect(() => assertDate('2026-13-01', 'x.mdx')).toThrow()
  })

  it('rejects the wrong shape or type', () => {
    expect(() => assertDate('16/07/2026', 'x.mdx')).toThrow(/YYYY-MM-DD/)
    expect(() => assertDate(20260716, 'x.mdx')).toThrow(/YYYY-MM-DD/)
    expect(() => assertDate(undefined, 'x.mdx')).toThrow(/YYYY-MM-DD/)
  })
})

describe('assertSlug', () => {
  it('accepts the slug shape the route can actually match', () => {
    expect(assertSlug('2026-07-16-south-korean', 'x.mdx')).toBe('2026-07-16-south-korean')
  })

  it('rejects nesting, which /writing/$slug cannot express', () => {
    expect(() => assertSlug('2026/deep', 'x.mdx')).toThrow(/nested post directories/)
  })

  it('rejects characters that would need URL escaping', () => {
    for (const bad of ['rock&roll', 'Has Space', 'UPPER', 'trailing-', 'dot.dot', 'a--b']) {
      expect(() => assertSlug(bad, 'x.mdx'), bad).toThrow(/not a usable slug/)
    }
  })
})

describe('parseFrontmatter', () => {
  it('normalises a YAML date to the string form the rest of the build expects', () => {
    const data = parseFrontmatter('---\ntitle: t\ndate: 2026-07-16\n---\n')
    expect(data?.date).toBe('2026-07-16')
  })

  it('returns null when there is no frontmatter to read', () => {
    expect(parseFrontmatter('just a body')).toBeNull()
  })
})
