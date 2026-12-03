import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/she-cakelicious/',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('/node_modules/')) return
          if (id.includes('/node_modules/three/')) return 'three-core'
          if (id.includes('/node_modules/@react-three/fiber/')) return 'r3f'
          if (id.includes('/node_modules/@react-three/') || /node_modules\/(camera-controls|maath|meshline|troika-three-text)\//.test(id)) return 'drei'
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react-vendor'
          if (/node_modules\/(gsap|lenis)\//.test(id)) return 'scroll-vendor'
          if (id.includes('/node_modules/framer-motion/')) return 'motion-vendor'
        },
      },
    },
  },
})
