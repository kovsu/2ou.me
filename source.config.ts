import { defineCollections, defineConfig } from 'fumadocs-mdx/config'
import { z } from 'zod'
import rehypeSlug from 'rehype-slug'

export const writing = defineCollections({
  type: 'doc',
  dir: 'content/writing',
  files: ['**/*.mdx'],
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.string(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    lang: z.enum(['en', 'zh-Hans']).default('en'),
    kind: z.enum(['note', 'tech']).default('note'),
  }),
})

export const projects = defineCollections({
  type: 'doc',
  dir: 'content/projects',
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    link: z.string(),
    github: z.string().optional(),
    type: z.enum(['personal', 'member', 'outside-collaborator']).default('personal'),
  }),
})

export default defineConfig({
  mdxOptions: {
    rehypePlugins: (v) => [rehypeSlug, ...v],
    rehypeCodeOptions: {
      themes: { dark: 'vesper' },
      defaultColor: 'dark',
      icon: false,
    },
  },
})
