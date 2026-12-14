import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Replaces __SITE_URL__ in index.html with VITE_SITE_URL (set it in Vercel or .env).
function siteUrl(url: string): Plugin {
  return {
    name: 'site-url',
    transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', url.replace(/\/$/, '')),
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const url = env.VITE_SITE_URL || 'https://ubong-essien.vercel.app'
  return {
    plugins: [react(), tailwindcss(), siteUrl(url)],
  }
})
