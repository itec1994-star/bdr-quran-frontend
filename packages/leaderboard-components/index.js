// docs ref:
// https://nuxtjs.org/docs/configuration-glossary/configuration-components/#library-authors
import { join } from 'path'

export default function () {
  this.nuxt.hook('components:dirs', (dirs) => {
    // Add buttons dir to the list
    dirs.push({ path: join(__dirname, 'buttons') })

    // Add chips dir to the list
    dirs.push({ path: join(__dirname, 'chips') })

    // Add dialogs dir to the list
    dirs.push({ path: join(__dirname, 'dialogs') })

    // Add layout dir to the list
    dirs.push({ path: join(__dirname, 'layout') })

    // Add skeleton dir to the list
    dirs.push({ path: join(__dirname, 'skeleton') })
  })
}
