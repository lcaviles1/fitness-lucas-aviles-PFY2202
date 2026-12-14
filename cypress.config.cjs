const {defineConfig} = require('cypress')
module.exports = defineConfig({
  e2e: {baseUrl: 'http://127.0.0.1:4187', supportFile: false},
  viewportWidth: 1100, viewportHeight: 800
})
