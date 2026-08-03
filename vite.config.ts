import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import { nitro } from 'nitro/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import mdx from 'fumadocs-mdx/vite'
import * as MdxConfig from './source.config'
import { writingMeta } from './plugins/writing-meta'
import { imageMeta } from './plugins/image-meta'
import { stripDrafts } from './plugins/strip-drafts'
import { subsetFonts } from './plugins/subset-fonts'

export default defineConfig({
  plugins: [
    subsetFonts(),
    writingMeta(),
    imageMeta(),
    stripDrafts(),
    mdx(MdxConfig, { index: false }),
    tailwindcss(),
    tanstackStart({
      prerender: {
        enabled: true,
        crawlLinks: true,
      },
    }),
    nitro(),
    viteReact(),
  ],
})
