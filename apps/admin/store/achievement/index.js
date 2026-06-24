import { getField, updateField } from 'vuex-map-fields'

const defaultAchievement = { name: undefined, type: undefined }

export const state = () => ({
  achievements: [],

  achievement: { ...defaultAchievement },

  headers: [
    { value: 'name', text: 'اسم الانجاز' },
    { value: 'type', text: 'نوع الانجاز' },
    { value: 'actions', text: '', sortable: false, width: '40px' }
  ]
})

export const getters = {
  getField
}

export const mutations = {
  updateField,

  SET_ACHIEVEMENT_LIST: (state, value) => (state.achievements = value),

  SET_ACHIEVEMENT: (state, value) => (state.achievement = value),

  RESET_ACHIEVEMENT: (state) => (state.achievement = { ...defaultAchievement })
}

export const actions = {
  async list(ctx) {
    try {
      const data = await this.$axios.$get(`/achievements`)

      ctx.commit('SET_ACHIEVEMENT_LIST', data)
    } catch (err) {}
  },

  async delete(ctx, payload) {
    try {
      await this.$axios.$delete(`/achievements/${payload}`)

      // show toaster message
      ctx.commit('SHOW_SUCCESS_MESSAGE', 'تم حذف الانجاز بنجاح', {
        root: true
      })

      ctx.dispatch('list')
    } catch (err) {}
  },

  async get(ctx) {
    try {
      const achievementId = ctx.state.achievement.id
      const data = await this.$axios.$get(`/achievements/${achievementId}`)

      ctx.commit('SET_ACHIEVEMENT', data)
    } catch (err) {}
  },

  async update(ctx) {
    try {
      const achievement = ctx.state.achievement

      await this.$axios.$put(`/achievements/${achievement.id}`, achievement)

      // show toaster message
      ctx.commit('SHOW_SUCCESS_MESSAGE', 'تم تعديل الانجاز بنجاح', {
        root: true
      })

      ctx.dispatch('list')
    } catch (err) {}
  },

  async create(ctx) {
    try {
      const achievement = ctx.state.achievement

      await this.$axios.$post(`/achievements`, achievement)

      // show toaster message
      ctx.commit('SHOW_SUCCESS_MESSAGE', 'تم إضافة الانجاز بنجاح', {
        root: true
      })

      ctx.dispatch('list')
    } catch (err) {}
  }
}
