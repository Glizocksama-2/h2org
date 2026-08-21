import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    ViteImageOptimizer({
      // Apply to all images in public/optimized-images and src/assets
      test: /\.(jpe?g|png|gif|tiff|webp|avif|svg)$/i,
      includePublic: true,
      logStats: true,
      png: {
        quality: 80,
        compressionLevel: 9,
      },
      jpeg: {
        quality: 80,
      },
      jpg: {
        quality: 80,
      },
      webp: {
        quality: 75,
        lossless: false,
      },
      avif: {
        quality: 65,
        lossless: false,
      },
      cache: true,
      cacheLocation: 'node_modules/.cache/vite-plugin-image-optimizer',
    }),
  ],
})