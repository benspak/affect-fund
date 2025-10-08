import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:5001',
        changeOrigin: true
      }
    }
  },
  build: {
    // Ensure proper build output
    outDir: 'dist',
    emptyOutDir: true,
    // Copy public folder files to dist
    copyPublicDir: true
  }
})
