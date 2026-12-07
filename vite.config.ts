import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// Relative base (`./`) ensures static assets resolve properly under GitHub Pages
// project subpaths (e.g. https://<user>.github.io/<repo>/) as well as custom domains.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'vendor-motion', test: /node_modules[\\/]framer-motion/, priority: 20 },
            { name: 'vendor-charts', test: /node_modules[\\/]recharts/, priority: 20 },
          ],
        },
      },
    },
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts', 'scripts/**/*.test.ts'],
  },
})
