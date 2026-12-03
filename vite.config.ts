import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const base = process.env.VITE_BASE_PATH || '/azure-apartments/'

export default defineConfig({
  base,
  plugins: [
    react(),
    {
      name: 'azure-social-image',
      transformIndexHtml(html) {
        const origin = process.env.VITE_SITE_ORIGIN
        if (!origin) return html
        const image = new URL(`${base}images/hero-1200.webp`, origin)
        return html.replace(/(<meta property="og:image" content=")[^"]+/, `$1${image.href}`)
      },
    },
  ],
})
