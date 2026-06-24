// https://nuxtjs.org/docs/directory-structure/modules/#provide-plugins
import { resolve } from 'path'

export default function () {
  // Register vee-vaildate plugin
  this.addPlugin(resolve(__dirname, 'vee-vaildate.js'))
}
