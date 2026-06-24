import { getField, updateField } from 'vuex-map-fields'

export const state = () => ({
  drawer: false,
  isFullScreen: false
})

export const getters = {
  getField
}

export const mutations = {
  updateField,

  TOGGLE_DRAWER: (state, value) => (state.drawer = value || !state.drawer),

  SET_FULL_SCREEN: (state, value) => (state.isFullScreen = value)
}

export const actions = {}
