import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  site: 'https://josegabriel-portfolio.pages.dev',
  vite: { plugins: [tailwindcss()] },
})
