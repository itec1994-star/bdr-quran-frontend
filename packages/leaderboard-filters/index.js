// https://nuxtjs.org/docs/directory-structure/modules/#provide-plugins
import { resolve } from 'path'

export default function () {
  // Register filters plugin (global vue filters)
  this.addPlugin(resolve(__dirname, 'filters.js'))
}
