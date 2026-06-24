import { resolve } from 'path'
import dotenv from 'dotenv'
import { config as vuetifyBaseConfig } from 'custom-vuetify'
import { publicRuntimeConfig } from 'nuxt-config'

dotenv.config({ path: resolve(__dirname, '../.env') })

export default {
  // Global page headers: https://go.nuxtjs.dev/config-head
  publicRuntimeConfig: {
    baseURL: process.env.BASE_URL || 'http://api.evally.net',
    websiteUrl: process.env.WEBSITE_URL || 'http://evally.net',
    adminUrl: process.env.ADMIN_URL || 'http://admin.evally.net',
    ...publicRuntimeConfig(process.env)
  },

  server: {
    host: process.env.HOST || "0.0.0.0",
    port: process.env.PORT || 3020
  },

  head: {
    titleTemplate: '%s - معنى اونلاين',
    title: 'admin',
    htmlAttrs: {
      lang: 'en'
    },
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'robots', content: 'noindex' },
      { name: 'googlebot', content: 'noindex' },
      { name: 'format-detection', content: 'telephone=no' }
    ],
    link: [
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Almarai:wght@300;400;500;700;800&display=swap'
      }
    ]
  },

  // Global CSS: https://go.nuxtjs.dev/config-css
  css: ['custom-vuetify/styles/override.scss', '~/assets/styles/styles.scss'],

  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: ['~/plugins/axios', '~/plugins/groups', '~/plugins/achievements'],

  // Auto import components: https://go.nuxtjs.dev/config-components
  components: [
    '~/components',
    '~/components/dialogs',
    '~/components/inputs',
    '~/components/menus'
  ],

  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: [
    // https://go.nuxtjs.dev/vuetify
    '@nuxtjs/vuetify',

    'custom-vuetify',

    'leaderboard-components',

    'leaderboard-filters',

    'leaderboard-validations'
  ],

  // Modules: https://go.nuxtjs.dev/config-modules
  modules: [
    // https://go.nuxtjs.dev/axios
    '@nuxtjs/axios',
    'cookie-universal-nuxt'
  ],

  // Axios module configuration: https://go.nuxtjs.dev/config-axios
  axios: {
    // Server-side base URL (used by Nuxt server during SSR)
    baseURL: process.env.SERVER_BASE_URL || process.env.BASE_URL || "http://api.evally.net",
    // Client-side base URL (used by browser)
    browserBaseURL: process.env.BASE_URL || "http://api.evally.net",
  },

  // Vuetify module configuration: https://go.nuxtjs.dev/config-vuetify
  vuetify: vuetifyBaseConfig,

  // Build Configuration: https://go.nuxtjs.dev/config-build
  build: {
    transpile: ['vuetify/lib', 'vee-validate/dist/rules']
  }
}
