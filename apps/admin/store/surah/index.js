import { getField, updateField } from 'vuex-map-fields'

export const state =	 () => ({
  surahs: [],

  headers: [
    { value: 'id', text: 'الرقم', width: '100px' },
    { value: 'name', text: 'السورة' },
    { value: 'pages', text: 'الصفحات' },
  ]
})

export const getters = {
  getField,

  surahs: state => state.surahs.map(surah => surah.name),
}

export const mutations = {
  updateField,

  SET_SURAH_LIST: (state, value) => (state.surahs = value),
}

export const actions = {
  async list(ctx) {
    try {
      const data = await this.$axios.$get(`/surahs`)

      ctx.commit('SET_SURAH_LIST', data)
    } catch (err) {}
  },
}
