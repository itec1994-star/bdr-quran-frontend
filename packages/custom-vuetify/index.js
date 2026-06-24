// docs ref:
// https://nuxtjs.org/docs/configuration-glossary/configuration-components/#library-authors
import { join } from 'path'
import config from './config'

export default  function () {
  this.nuxt.hook('components:dirs', (dirs) => {
    // Add ./components dir to the list
    dirs.push({
      path: join(__dirname, 'components'),
    })
  })
}

export {
  config,
}