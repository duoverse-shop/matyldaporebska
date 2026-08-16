import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'astro/config'
import react from '@astrojs/react'

const projectRoot = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  site: 'https://matyldaporebska.pl',
  output: 'static',
  trailingSlash: 'always',
  integrations: [react()],
  vite: {
    resolve: {
      alias: {
        '@': path.join(projectRoot, 'src'),
      },
    },
  },
})
