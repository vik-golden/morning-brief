import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Relative base so the app works on GitHub Pages (a sub-path like /morning-brief/)
  // and anywhere else we host it later.
  base: './',
})
