import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base, so the same build works on GitHub Pages, Vercel or any subfolder.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: { port: 5173, strictPort: true },
})
