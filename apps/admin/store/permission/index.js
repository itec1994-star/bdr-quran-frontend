import { getField, updateField } from 'vuex-map-fields'

export const state = () => ({
  permissions: []
})

export const getters = {
  getField,

  permissions: (state) => state.permissions
}

export const mutations = {
  updateField,

  SET_PERMISSION_LIST: (state, value) => (state.permissions = value)
}

export const actions = {
  async list(ctx) {
    try {
      const data = await this.$axios.$get(`/permissions`)

      ctx.commit('SET_PERMISSION_LIST', data)
    } catch (err) {}
  }
}
