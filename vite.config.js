import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' hace que el build funcione también en GitHub Pages (charlie9126.github.io/carlosd)
export default defineConfig({
  plugins: [react()],
  base: './',
})
