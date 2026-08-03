import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { imageMeta } from '../plugins/image-meta'
import { subsetFonts } from '../plugins/subset-fonts'

export default defineConfig({
  plugins: [subsetFonts(), imageMeta(), tailwindcss()],
})
