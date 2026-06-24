import { getField, updateField } from 'vuex-map-fields'

export const state = () => ({
  snackbar: false,
  snackType: '',
  message: '',

  user: null,

  permissions: []
})

export const getters = {
  getField,

  permissions: (state) => state.permissions?.join('|')
}

export const mutations = {
  updateField,

  SHOW_SUCCESS_MESSAGE: (state, message) => {
    state.snackbar = true
    state.snackType = 'success'

    state.message = message
  },

  SHOW_ERROR_MESSAGE: (state, message) => {
    state.snackbar = true
    state.snackType = 'error'

    state.message = message
  },

  SET_USER: (state, payload) => {
    state.user = payload
  },

  SET_PERMISSIONS: (state, payload) => {
    state.permissions = payload.map((permission) => permission.name)
  }
}

export const actions = {
  async nuxtServerInit(ctx, { redirect }) {
    const payload = { redirect }

    // promise all
    await ctx.dispatch('authenticate', payload)
  },

  async authenticate(ctx, { redirect }) {
    // get user updatable fields
    const token = this.$cookies.get('__token__')

    // if no user detected => redirect to login page
    if (!token) {
      redirect('/login')
      return false
    }

    this.$axios.setToken(token, 'Bearer')

    // get user from cookies
    let user = this.$cookies.get('user')

    if (!user) return

    try {
      user = await this.$axios.$get(`/students/${user.id}`)

      const permissions = await this.$axios.$get(
        `/students/${user.id}/permissions`
      )

      ctx.commit('SET_USER', user)

      ctx.commit('SET_PERMISSIONS', permissions)
    } catch (error) {
      console.error(error)
      redirect('/login')
    }

    await ctx.dispatch('init')

    return true
  },

  async init(ctx) {
    await Promise.all([
      ctx.dispatch('group/list', null, { root: true }),

      ctx.dispatch('surah/list', null, { root: true })
    ])

    const selectedGroup = this.$cookies.get('selectedGroup')

    if (selectedGroup)
      ctx.commit('group/UPDATE_SELECTED_GROUP', selectedGroup, { root: true })
    else
      ctx.commit(
        'group/UPDATE_SELECTED_GROUP',
        ctx.rootGetters['group/filteredGroups'][0]?.value,
        { root: true }
      )
  }
}
