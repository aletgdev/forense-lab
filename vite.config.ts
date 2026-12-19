import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import { catalogPaths } from './src/catalogRoutes.ts'

function staticCatalogPages(): Plugin {
  return {
    name: 'forense-lab:static-catalog-pages',
    apply: 'build',
    async writeBundle(options, bundle) {
      const { dir } = options
      const index = bundle['index.html']
      if (!dir || index?.type !== 'asset') {
        throw new Error('No se encontró el HTML de entrada del catálogo')
      }

      await Promise.all(catalogPaths.map(async (path) => {
        const pageDirectory = resolve(dir, `.${path}`)
        await mkdir(pageDirectory, { recursive: true })
        await writeFile(resolve(pageDirectory, 'index.html'), index.source)
      }))
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), staticCatalogPages()],
})
