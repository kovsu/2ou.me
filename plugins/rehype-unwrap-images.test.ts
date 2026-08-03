import { describe, expect, it } from 'vitest'
import { type HastNode, rehypeUnwrapImages } from './rehype-unwrap-images'

const img = (type = 'element'): HastNode =>
  type === 'element' ? { type, tagName: 'img' } : { type, name: 'img' }

const p = (...children: HastNode[]): HastNode => ({ type: 'element', tagName: 'p', children })

const text = (value: string): HastNode => ({ type: 'text', value })

function run(...children: HastNode[]) {
  const tree: HastNode = { type: 'root', children }
  rehypeUnwrapImages()(tree)
  return tree.children ?? []
}

describe('rehypeUnwrapImages', () => {
  it('lifts a lone image out of its paragraph', () => {
    const out = run(p(img()))
    expect(out).toHaveLength(1)
    expect(out[0].tagName).toBe('img')
    expect(out[0].properties?.dataMdxBlockImage).toBe('')
  })

  it('lifts the mdxJsxTextElement shape other plugins produce', () => {
    // The regression this file exists for: fumadocs' remarkImage rewrote
    // ![](...) into a JSX node, the unwrap missed it, and <figure> hydrated
    // inside <p>.
    const out = run(p(img('mdxJsxTextElement')))
    expect(out).toHaveLength(1)
    expect(out[0].name).toBe('img')
    expect(out[0].attributes).toContainEqual({
      type: 'mdxJsxAttribute',
      name: 'data-mdx-block-image',
      value: '',
    })
  })

  it('ignores surrounding whitespace when deciding the image is alone', () => {
    const out = run(p(text('\n  '), img(), text(' ')))
    expect(out).toHaveLength(1)
    expect(out[0].tagName).toBe('img')
  })

  it('leaves an image with real prose siblings inside its paragraph', () => {
    const out = run(p(text('see '), img()))
    expect(out).toHaveLength(1)
    expect(out[0].tagName).toBe('p')
    expect(out[0].children).toHaveLength(2)
    expect(out[0].children?.[1].properties?.dataMdxBlockImage).toBeUndefined()
  })

  it('unwraps several images sharing one paragraph', () => {
    const out = run(p(img(), img()))
    expect(out).toHaveLength(2)
    expect(out.every((node) => node.tagName === 'img')).toBe(true)
  })

  it('recurses into containers without disturbing other content', () => {
    const section: HastNode = {
      type: 'element',
      tagName: 'section',
      children: [p(text('hello')), p(img())],
    }
    const out = run(section)
    expect(out[0].children?.map((node) => node.tagName)).toEqual(['p', 'img'])
  })
})
