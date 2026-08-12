import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'Safalta Academy',
        short_name: 'Safalta',
        description: 'Live classes, notes aur weekly exams — ek hi jagah.',
        theme_color: '#14213D',
        background_color: '#F7F8FA',
        display: 'standalone',
        start_url: '/',
        icons: [
          {
            src: 'icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: 'icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          }
        ]
      },
      workbox: {
        // Cache app shell + static assets so notes/videos list still opens offline.
        // Live YouTube stream itself still needs internet — that's expected.
        globPatterns: ['**/*.{js,css,html,svg,png,ico}']
      }
    })
  ]
})
