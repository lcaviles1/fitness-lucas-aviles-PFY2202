import {defineConfig} from 'vite'
import {createRequire} from 'node:module'

const api = createRequire(import.meta.url)('./server/api.cjs')

const install = server => { server.middlewares.use(api) }
export default defineConfig({
  plugins: [{name: 'fitness-mock-api', configureServer: install, configurePreviewServer: install}],
  esbuild: {jsx: 'automatic'}
})
