import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    assetsDir: 'static',
    chunkSizeWarningLimit: 1500,
  },
  server: {
    port: 5175,
    host: '127.0.0.1',
  },
  preview: {
    port: 4175,
    host: '127.0.0.1',
  },
});
