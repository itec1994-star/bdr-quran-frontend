import { getField, updateField } from 'vuex-map-fields'

export const state = () => ({
  list: [],
  program: {
    id: null,
    name: '',
    fields: []
  },
  assignments: {
    programId: null,
    groupIds: []
  },
  headers: [
    { value: 'name', text: 'اسم البرنامج' },
    { value: 'fields_count', text: 'عدد الحقول', width: '140px' },
    { value: 'actions', text: '', sortable: false, width: '120px' }
  ]
})

export const getters = {
  getField
}

export const mutations = {
  updateField,
  SET_LIST: (state, value) => (state.list = value),
  SET_PROGRAM: (state, value) => (state.program = value),
  RESET_PROGRAM: (state) =>
    (state.program = { id: null, name: '', fields: [] }),
  SET_ASSIGNMENTS: (state, value) => (state.assignments = value)
}

export const actions = {
  async list(ctx) {
    try {
      const data = await this.$axios.$get('/dynamic-programs')
      ctx.commit('SET_LIST', data)
    } catch (err) {}
  },
  async get(ctx, id) {
    try {
      const data = await this.$axios.$get(`/dynamic-programs/${id}`)
      ctx.commit('SET_PROGRAM', data)
      return data
    } catch (err) {}
  },
  async create(ctx) {
    try {
      const body = ctx.state.program
      const data = await this.$axios.$post('/dynamic-programs', body)
      ctx.commit('SHOW_SUCCESS_MESSAGE', 'تم إنشاء البرنامج بنجاح', {
        root: true
      })
      ctx.commit('SET_PROGRAM', data)
      ctx.dispatch('list')
      return data
    } catch (err) {}
  },
  async update(ctx) {
    try {
      const id = ctx.state.program.id
      const body = ctx.state.program
      await this.$axios.$put(`/dynamic-programs/${id}`, body)
      ctx.commit('SHOW_SUCCESS_MESSAGE', 'تم تعديل البرنامج بنجاح', {
        root: true
      })
      ctx.dispatch('list')
    } catch (err) {}
  },
  async delete(ctx, id) {
    try {
      await this.$axios.$delete(`/dynamic-programs/${id}`)
      ctx.commit('SHOW_SUCCESS_MESSAGE', 'تم حذف البرنامج بنجاح', {
        root: true
      })
      ctx.dispatch('list')
    } catch (err) {}
  },
  async listAssignments(ctx, programId) {
    try {
      const data = await this.$axios.$get(
        `/dynamic-programs/${programId}/assignments`
      )
      ctx.commit('SET_ASSIGNMENTS', {
        programId,
        groupIds: data.group_names || data.group_ids || []
      })
      return data
    } catch (err) {}
  },
  async assignGroups(ctx, { programId, groupIds }) {
    try {
      await this.$axios.$post(`/dynamic-programs/${programId}/assign`, {
        group_ids: groupIds
      })
      ctx.commit('SHOW_SUCCESS_MESSAGE', 'تم تعيين المجموعات بنجاح', {
        root: true
      })
      return true
    } catch (err) {
      const message =
        err?.response?.data?.message || 'تعذر حفظ المجموعات المختارة'
      ctx.commit('SHOW_ERROR_MESSAGE', message, { root: true })
      return false
    }
  },
  async stats(ctx, { programId, group }) {
    try {
      const data = await this.$axios.$get(
        `/dynamic-programs/${programId}/students`,
        { params: { group } }
      )
      return data
    } catch (err) {}
  },
  async studentSubmissions(ctx, { programId, studentId }) {
    try {
      const data = await this.$axios.$get(
        `/dynamic-programs/${programId}/students/${studentId}/submissions`
      )
      return data
    } catch (err) {}
  },
  async updateSubmission(ctx, { submissionId, selections, date }) {
    try {
      const body = { selections }
      if (date) body.date = date
      const data = await this.$axios.$patch(
        `/dynamic-program-submissions/${submissionId}`,
        body
      )
      ctx.commit('SHOW_SUCCESS_MESSAGE', 'تم تعديل السجل بنجاح', {
        root: true
      })
      return data
    } catch (err) {
      const message =
        err?.response?.data?.message || 'تعذر تعديل السجل'
      ctx.commit('SHOW_ERROR_MESSAGE', message, { root: true })
    }
  },
  async deleteSubmission(ctx, submissionId) {
    try {
      await this.$axios.$delete(
        `/dynamic-program-submissions/${submissionId}`
      )
      ctx.commit('SHOW_SUCCESS_MESSAGE', 'تم حذف السجل بنجاح', {
        root: true
      })
      return true
    } catch (err) {
      const message =
        err?.response?.data?.message || 'تعذر حذف السجل'
      ctx.commit('SHOW_ERROR_MESSAGE', message, { root: true })
    }
  }
}
