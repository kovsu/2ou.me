import { defineCollections, defineConfig } from 'fumadocs-mdx/config'
import { z } from 'zod'
import rehypeSlug from 'rehype-slug'
import { rehypeUnwrapImages } from './plugins/rehype-unwrap-images'

/**
 * A calendar date that actually exists. `z.string()` alone would accept
 * "2026-13-45", which then becomes an Invalid Date in sort order, RSS pubDate
 * and JSON-LD.
 */
const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'date must be YYYY-MM-DD')
  .refine((value) => {
    const parsed = new Date(`${value}T00:00:00Z`)
    return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value
  }, 'date is not a real calendar date')

export const writing = defineCollections({
  type: 'doc',
  dir: 'content/writing',
  files: ['**/*.mdx'],
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    cover: z.string().optional(),
    date: isoDate,
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    lang: z.enum(['en', 'zh-Hans']).default('en'),
    kind: z.enum(['note', 'tech']).default('note'),
    scenes: z.boolean().default(false),
  }),
})

/** Personal works — shown on the home page when entries exist. */
export const works = defineCollections({
  type: 'doc',
  dir: 'content/works',
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    link: z.string(),
    github: z.string().optional(),
  }),
})

export default defineConfig({
  mdxOptions: {
    // fumadocs' remarkImage rewrites ![](...) into JSX img nodes and tries to
    // resolve /public paths itself; sizes come from virtual:image-meta instead.
    remarkImageOptions: false,
    rehypePlugins: (v) => [rehypeSlug, rehypeUnwrapImages, ...v],
    rehypeCodeOptions: {
      themes: { dark: 'vesper' },
      defaultColor: 'dark',
      icon: false,
    },
  },
})
