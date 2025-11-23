import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      
      registerType: 'autoUpdate',
      includeAssets: ['vite.svg'], 
      manifest: {
        name: 'Kamus Saku KUHP Baru',
        short_name: 'KUHP Baru',
        description: 'Aplikasi pencarian pasal KUHP Baru (UU No. 1 Tahun 2023)',
        theme_color: '#ffffff',      
        background_color: '#fafafa', 
        display: 'standalone',       
        scope: '/',
        start_url: '/',
        orientation: 'portrait',
        icons: [
          {
            src: 'pwa-192x192.png', 
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png', 
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable' 
          }
        ]
      }
    })
  ],
})