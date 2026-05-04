import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      'componentes/stepper': path.resolve(__dirname, '../stepper/src'),
      'componentes/modal': path.resolve(__dirname, '../modal/src'),
      'componentes/upload-file': path.resolve(__dirname, '../upload-file/src'),
    },
  },
  build: {
    rollupOptions: {
      // heic2any es una peer dep opcional — no se incluye en el bundle del demo
      external: ['heic2any'],
    },
  },
});
