import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Tailwind is configured via PostCSS (postcss.config.js). Don't import a non-existent '@tailwindcss/vite' package here.

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
