
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve, fileURLToPath } from 'node:url'

const frontendDir = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  plugins: [react()],
  base: '/static/frontend/',
  build: {
    outDir: resolve(frontendDir, '../backend/static/frontend'),
    emptyOutDir: true,
  },
})

