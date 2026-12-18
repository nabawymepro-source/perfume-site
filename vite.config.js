import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Served from the site root, like the original (deep links such as /products/bliss
// need a host that answers every path with index.html; `vite preview` does).
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
  build: { outDir: 'build', assetsDir: 'bundle' },
})
