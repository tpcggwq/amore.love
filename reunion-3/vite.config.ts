import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './', // Relative paths for iframe usage
  server: {
    port: 5176,
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
