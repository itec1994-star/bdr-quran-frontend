import { orderBy } from 'lodash'
import { getField, updateField } from 'vuex-map-fields'

export const state = () => ({
  programs: [],

  studentPrograms: [],
  studentStatistics: {},

  filter: { search: '', dates: null },

  paginationOptions: { sortBy: ['sort_num'], sortDesc: [false] },

  headers: [
    { value: 'sort_num', text: 'الترتيب', width: '100px' },
    { value: 'name', text: 'الاسم', copyable: true },
    { value: 'group', text: 'المجموعة' },
    { value: 'truth_programs_count', text: 'البرامج المقدمة' },
    { value: 'actions', text: '', sortable: false, width: '40px' }
  ],

  studentHeaders: [
    { value: 'date', text: 'التاريخ' },
    { value: 'tickets', text: 'التيكتس' },
    { value: 'actions', text: '', sortable: false, width: '40px' }
  ]
})

export const getters = {
  getField,

  filteredPrograms: (state) => {
    return state.programs.filter((program) => {
      return program.name.toLowerCase().includes(state.filter.search)
    })
  },

  filters: (state) =>
    state.filter.dates
      ? {
          from: state.filter.dates[0],
          to: state.filter.dates[1]
        }
      : {}
}

export const mutations = {
  updateField,

  SET_TRUTH_PROGRAM_LIST: (state, value) => (state.programs = value),

  SET_STUDENT_PROGRAM_LIST: (state, res) => {
    // sort value by date (desc) using lodash orderBy
    state.studentPrograms = orderBy(res.list, ['date'], ['desc'])

    state.studentStatistics = res.statistics
  }
}

export const actions = {
  async list(ctx) {
    try {
      const data = await this.$axios.$get('/truth-programs', {
        params: {
          ...ctx.getters.filters,
          ...ctx.rootGetters['group/groupParams']
        }
      })

      ctx.commit('SET_TRUTH_PROGRAM_LIST', data)
    } catch (err) {}
  },

  async studentPrograms(ctx, studentId) {
    try {
      const data = await this.$axios.$get(
        `truth-programs/by-student/${studentId}`
      )

      ctx.commit('SET_STUDENT_PROGRAM_LIST', data)
    } catch (err) {}
  }
}
