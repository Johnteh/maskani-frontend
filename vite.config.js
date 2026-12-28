import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // The Django backend has no CORS setup, so in development the browser talks to this server
    // and it forwards /api to Django. The app then calls relative URLs like /api/v1/units/.
    proxy: {
      '/api': 'http://localhost:8000',
    },
  },
})
