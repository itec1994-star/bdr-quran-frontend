import themeColors from './themeColors'
import ar from 'vuetify/lib/locale/ar'

export default {
  customVariables: ['~/assets/variables.scss'],
  treeShake: true,
  rtl: true,
  lang: {
    locales: { ar },
    current: 'ar',
  },

  // modifies the values used for viewport calculations
  // On large and extra-large screens: Vuetify requires to add width of the browser’s scrollbar to the defined breakpoints
  breakpoint: {
    thresholds: {
      xs: 577,
      sm: 767,
      md: 991 + 17,
      lg: 1199 + 17,
    },
    scrollBarWidth: 0,
  },

  // override default vuetify icons
  icons: {
    values: {
      dropdown: 'mdi-chevron-down',
    },
  },

  theme: {
    options: {
      customProperties: true,
    },
    themes: {
      light: themeColors,
    },
  },
}
