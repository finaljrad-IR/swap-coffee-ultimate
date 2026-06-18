import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { nodePolyfills } from 'vite-plugin-node-polyfills';
import { VitePWA } from 'vite-plugin-pwa';
import path from 'path';

export default defineConfig({
  plugins: [
    react(),
    nodePolyfills({
      include: ['buffer', 'process', 'crypto', 'stream', 'util', 'events'],
      globals: { Buffer: true, global: true, process: true }
    }),
    VitePWA({
      registerType: 'autoUpdate',
      strategies: 'generateSW',
      manifest: {
        name: 'SWAP.COFFEE - Ultimate TON DEX',
        short_name: 'SWAP.COFFEE',
        description: 'Professional TON Blockchain DEX Platform',
        theme_color: '#667eea',
        background_color: '#0f0c29',
        display: 'standalone',
        orientation: 'portrait-primary',
        icons: [
          { src: '/pwa-64x64.png', sizes: '64x64', type: 'image/png' },
          { src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          {
            src: '/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: '/maskable-icon-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          }
        ],
        screenshots: [
          { src: '/screenshot-wide.png', sizes: '540x720', type: 'image/png' },
          { src: '/screenshot-narrow.png', sizes: '270x540', type: 'image/png' }
        ],
        categories: ['finance', 'utilities'],
        start_url: '/',
        scope: '/'
      }
    })
  ],
  define: {
    global: 'globalThis',
    'process.env': JSON.stringify(process.env)
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@types': path.resolve(__dirname, './src/types'),
      '@utils': path.resolve(__dirname, './src/utils'),
      '@services': path.resolve(__dirname, './src/services'),
      '@components': path.resolve(__dirname, './src/components'),
      '@hooks': path.resolve(__dirname, './src/hooks'),
      buffer: 'buffer',
      process: 'process/browser',
      stream: 'stream-browserify',
      util: 'util',
      events: 'events'
    }
  },
  server: {
    port: 5173,
    host: '0.0.0.0',
    strictPort: false,
    cors: true,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
        ws: true
      },
      '/ws': {
        target: 'ws://localhost:8082',
        ws: true
      }
    }
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'esbuild',
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          ton: ['@ton/ton', '@ton/core', '@tonconnect/ui']
        }
      }
    }
  },
  ssr: {
    noExternal: ['@ton/ton', '@ton/core', '@tonconnect/ui']
  },
  optimizeDeps: {
    include: ['@ton/ton', '@ton/core', '@ton/crypto', '@tonconnect/ui', 'react', 'react-dom']
  }
});
