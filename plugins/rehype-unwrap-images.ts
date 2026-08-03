/**
 * A Markdown image arrives wrapped in a paragraph. The MDX component map turns
 * Lone `img` nodes become `Figure`, which renders a real `<figure>` and is
 * invalid inside `<p>`. Mark only the lifted images so mixed prose can keep a
 * native inline image.
 * The browser's parser silently closes the `<p>` early, React hydrates against
 * the JSX shape, and the two trees disagree. Lift lone images out of their
 * paragraph at the hast stage so the shapes match.
 *
 * Images appear as plain `element`/`img` nodes with fumadocs' remarkImage
 * disabled, and as `mdxJsxTextElement`/`mdxJsxFlowElement` named `img` when
 * anything upstream has converted them. Both count.
 */
export interface HastNode {
  type: string
  tagName?: string
  name?: string
  value?: string
  properties?: Record<string, unknown>
  attributes?: Array<{ type: string; name?: string; value?: unknown }>
  children?: HastNode[]
}

function isImage(node: HastNode) {
  if (node.type === 'element') return node.tagName === 'img'
  if (node.type === 'mdxJsxTextElement' || node.type === 'mdxJsxFlowElement') {
    return node.name === 'img'
  }
  return false
}

function loneImages(node: HastNode) {
  const isParagraph =
    (node.type === 'element' && node.tagName === 'p') ||
    ((node.type === 'mdxJsxTextElement' || node.type === 'mdxJsxFlowElement') && node.name === 'p')
  if (!isParagraph || !node.children) return null
  const kids = node.children.filter(
    (child) => child.type !== 'text' || (child.value ?? '').trim() !== '',
  )
  if (kids.length === 0) return null
  return kids.every(isImage) ? kids : null
}

function markBlockImage(node: HastNode) {
  if (node.type === 'element') {
    node.properties = { ...node.properties, dataMdxBlockImage: '' }
    return node
  }

  node.attributes = [
    ...(node.attributes ?? []).filter((attribute) => attribute.name !== 'data-mdx-block-image'),
    { type: 'mdxJsxAttribute', name: 'data-mdx-block-image', value: '' },
  ]
  return node
}

export function rehypeUnwrapImages() {
  return (tree: HastNode) => {
    const walk = (node: HastNode) => {
      if (!node.children) return
      const next: HastNode[] = []
      for (const child of node.children) {
        const images = loneImages(child)
        if (images) {
          next.push(...images.map(markBlockImage))
          continue
        }
        walk(child)
        next.push(child)
      }
      node.children = next
    }
    walk(tree)
  }
}
