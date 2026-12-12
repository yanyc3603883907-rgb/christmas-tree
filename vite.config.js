import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    target: ['es2020', 'safari15', 'chrome87'],
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 2000,
    rollupOptions: {
      output: {
        manualChunks: { three: ['three'] }
      }
    }
  },
  server: { host: true, port: 5173 },
  optimizeDeps: { exclude: ['@dimforge/rapier3d-compat'] }
});
