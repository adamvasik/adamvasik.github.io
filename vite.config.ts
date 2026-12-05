import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', 'VITE_');
  const rawBase = env.VITE_BASE_PATH?.trim();
  const base = rawBase ? `${rawBase.replace(/\/+$/, '')}/` : './';

  return {
    base,
    plugins: [react()],
    optimizeDeps: {
      include: ['three', '@react-three/fiber', '@react-three/drei', '@react-three/postprocessing'],
    },
    build: {
      chunkSizeWarningLimit: 700,
      rollupOptions: {
        output: {
          manualChunks(id) {
            const normalized = id.replace(/\\/g, '/');
            if (!normalized.includes('/node_modules/')) return;
            if (normalized.includes('/node_modules/three/')) {
              return 'vendor-three';
            }
            if (
              normalized.includes('/node_modules/@react-three/') ||
              normalized.includes('/node_modules/three-stdlib/') ||
              normalized.includes('/node_modules/postprocessing/')
            ) {
              return 'vendor-r3f';
            }
            if (
              normalized.includes('/node_modules/framer-motion/') ||
              normalized.includes('/node_modules/lucide-react/')
            ) {
              return 'vendor-ui';
            }
          },
        },
      },
    },
  };
});
