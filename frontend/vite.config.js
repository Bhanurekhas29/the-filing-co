import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The dev server forwards API and media requests to PHP, so the browser sees one origin.
const backend = { target: 'http://127.0.0.1:8000', changeOrigin: false }

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
    proxy: { '/api': backend, '/media': backend },
  },
})
