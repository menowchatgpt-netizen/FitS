import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'icons/*.png'],
      manifest: {
        name: 'FitS — AI Fitness',
        short_name: 'FitS',
        description: 'Your AI personal trainer.',
        theme_color: '#06070A',
        background_color: '#06070A',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: '/icons/icon-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        runtimeCaching: [
          {
            // Supabase REST/realtime — network-first, fall back to cache
            urlPattern: /^https:\/\/.*\.supabase\.co\/(rest|auth|realtime)\/.*$/i,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'fits-supabase',
              networkTimeoutSeconds: 6,
              expiration: { maxEntries: 200, maxAgeSeconds: 60 * 60 * 24 },
            },
          },
          {
            // ExerciseDB — long-lived cache
            urlPattern: /^https:\/\/.*exercisedb.*\.p\.rapidapi\.com\/.*$/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'fits-exercises',
              expiration: { maxEntries: 1000, maxAgeSeconds: 60 * 60 * 24 * 30 },
            },
          },
          {
            // Gemini — never cache (always fresh)
            urlPattern: /^https:\/\/generativelanguage\.googleapis\.com\/.*$/i,
            handler: 'NetworkOnly',
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      '@fits/core': new URL('../../packages/core/src', import.meta.url).pathname,
      '@fits/ui': new URL('../../packages/ui/src', import.meta.url).pathname,
    },
  },
  server: { port: 5173 },
});
