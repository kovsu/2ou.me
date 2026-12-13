declare module 'virtual:writing-meta' {
  const entries: Array<{
    slug: string
    title: string
    description?: string
    cover?: string
    date: string
    tags?: string[]
    draft?: boolean
    lang?: 'en' | 'zh-Hans'
    kind?: 'note' | 'tech'
    scenes?: boolean
  }>
  export default entries
}

declare module 'virtual:image-meta' {
  const sizes: Record<string, [width: number, height: number]>
  export default sizes
}
