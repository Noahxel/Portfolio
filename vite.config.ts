import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages serves the site under /Portfolio/; the Docker image sets BASE_PATH=/ to serve it at the root.
export default defineConfig({
  base: process.env.BASE_PATH ?? '/Portfolio/',
  plugins: [react(), tailwindcss()],
  define: { __BUILD_DATE__: JSON.stringify(new Date().toISOString()) },
})
