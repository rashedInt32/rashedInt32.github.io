import { defineConfig, type Plugin } from 'vite'
import { profile, work } from './src/about'
import { projects } from './src/projects'
import { renderRaw } from './src/raw'

/** Writes the site as plain HTML into index.html's <!--raw--> slot. See src/raw.ts. */
function rawHtml(): Plugin {
  let base = '/'
  return {
    name: 'harbor-raw-html',
    configResolved(config) {
      base = config.base
    },
    transformIndexHtml(html) {
      if (!html.includes('<!--raw-->')) throw new Error('index.html lost its <!--raw--> slot')
      return html.replace('<!--raw-->', renderRaw(projects, profile, work, `${base}rashed-parvez-cv.pdf`))
    },
  }
}

export default defineConfig({
  plugins: [rawHtml()],
  build: { target: 'es2022', chunkSizeWarningLimit: 1500 },
  server: { port: 5199, strictPort: true },
})
