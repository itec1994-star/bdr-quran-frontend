import { resolve } from "path";
import dotenv from "dotenv";
import { publicRuntimeConfig } from "nuxt-config";
dotenv.config({ path: resolve(__dirname, "../.env") });

export default {
  // Global page headers: https://go.nuxtjs.dev/config-head

  publicRuntimeConfig: {
    websiteUrl: process.env.WEBSITE_URL || "http://evally.net",
    baseUrl: process.env.BASE_URL || "http://api.evally.net",
    adminUrl: process.env.ADMIN_URL || "http://admin.evally.net",
    ...publicRuntimeConfig(process.env),
  },

  server: {
    host: process.env.HOST || "0.0.0.0",
    port: process.env.PORT || 3010,
  },

  head: {
    title: "Arkan",
    meta: [
      { charset: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "robots", content: "noindex" },
      { name: "googlebot", content: "noindex" },
      { name: "format-detection", content: "telephone=no" },
      { name: "theme-color", content: "#2C3D4F" },
    ],
    link: [
      { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Baloo+Bhaijaan+2:wght@400;500;700;800&display=swap",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Alexandria:wght@200;300;400;500;600;700;900&display=swap",
      },
    ],
  },

  // Global CSS: https://go.nuxtjs.dev/config-css
  css: ["~/assets/sass/index.sass"],

  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: [
    "~/plugins/achievements",
    "~/plugins/axios",
    "~/plugins/dayjs",
    { src: "~/plugins/datepicker.js", ssr: false },
    "~/plugins/global-variables",
    "~/plugins/groups",
    "~/plugins/v-select",
    { src: "~/plugins/vue-confetti.js", mode: "client" },
    "~/plugins/vue-portal",
  ],
  // Auto import components: https://go.nuxtjs.dev/config-components
  components: true,

  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: [
    // https://go.nuxtjs.dev/tailwindcss
    "@nuxtjs/tailwindcss",

    "leaderboard-filters",

    "leaderboard-validations",
  ],

  // Modules: https://go.nuxtjs.dev/config-modules
  modules: [
    // https://go.nuxtjs.dev/axios
    "@nuxtjs/axios",
    // https://go.nuxtjs.dev/pwa
    "@nuxtjs/pwa",
    "cookie-universal-nuxt",
  ],

  router: {
    middleware: ["authenticated", "maintenance"],
  },

  // PWA module configuration: https://go.nuxtjs.dev/pwa
  pwa: {
    manifest: {
      lang: "ar",
      name: "Arkan",
      short_name: "Arkan",
      background_color: "#1F5383",
      theme_color: "#1F5383",
      dir: "rtl",
      crossorigin: "use-credentials",
    },
  },

  // Build Configuration: https://go.nuxtjs.dev/config-build
  build: {
    extend(config, ctx) {
      config.module.rules.push({
        test: /\.(ogg|mp3|wav|mpe?g)$/i,
        loader: "file-loader",
        options: {
          name: "[path][name].[ext]",
        },
      });
    },

    loaders: {
      css: {
        modules: false,
      },
    },

    transpile: ["vee-validate/dist/rules", "chart.js", "vue-chartjs"],
  },

  axios: {
    // Server-side base URL (used by Nuxt server during SSR)
    baseURL: process.env.SERVER_BASE_URL || process.env.BASE_URL || "http://api.evally.net",
    // Client-side base URL (used by browser)
    browserBaseURL: process.env.BASE_URL || "http://api.evally.net",
  }
};
