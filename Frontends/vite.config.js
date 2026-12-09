import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
// base : le site est publié sur https://wesley971.github.io/Argent-Bank/
export default defineConfig({
  plugins: [react()],
  base: '/Argent-Bank/',
})
