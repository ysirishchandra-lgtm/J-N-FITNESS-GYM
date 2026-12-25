import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2022',
    sourcemap: false,
    cssCodeSplit: true,
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          'r3f-drei': ['@react-three/fiber', '@react-three/drei'],
          'motion-vendor': ['gsap', 'lenis'],
          'icons-vendor': ['lucide-react'],
        },
      },
    },
  },
});
