export const watchSelectedGroup = {
  computed: {
    groupsList() {
      return this.$store.getters['group/groupsList']
    }
  },

  watch: {
    '$store.state.group.selectedGroup'() {
      this.$fetch()
    }
  }
}

export const fullScreen = {
  computed: {
    isFullScreen() {
      return this.$store.state.layout.isFullScreen
    }
  },

  methods: {
    openFullscreen() {
      if (!document) return

      this.$store.commit('layout/SET_FULL_SCREEN', true)

      this.$store.commit('layout/TOGGLE_DRAWER', false)

      const element = document.documentElement

      if (element.requestFullscreen) element.requestFullscreen()
      else if (element.webkitRequestFullscreen)
        /* Safari */
        element.webkitRequestFullscreen()
      else if (element.msRequestFullscreen)
        /* IE11 */
        element.msRequestFullscreen()
    },

    closeFullscreen() {
      if (!document) return

      this.$store.commit('layout/SET_FULL_SCREEN', false)

      this.$store.commit('layout/TOGGLE_DRAWER', true)

      if (document.exitFullscreen) document.exitFullscreen()
      else if (document.webkitExitFullscreen)
        /* Safari */
        document.webkitExitFullscreen()
      else if (document.msExitFullscreen)
        /* IE11 */
        document.msExitFullscreen()
    },
    toggleFullScreen() {
      if (this.isFullScreen) this.closeFullscreen()
      else this.openFullscreen()
    }
  },

  mounted() {
    if (
      document.fullscreenElement ||
      document.webkitFullscreenElement ||
      document.msFullscreenElement
    )
      this.isFullScreen = true
  }
}
