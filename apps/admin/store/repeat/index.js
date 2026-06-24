import { orderBy } from 'lodash'
import { getField, updateField } from 'vuex-map-fields'

export const state = () => ({
  repeats: [],

  studentRepeats: [],

  studentRepeatRecords: [],

  repeatRecord: {},

  filter: { search: '', dates: null, returnPagesCount: false },

  paginationOptions: { sortBy: ['sort_num'], sortDesc: [false] },

  headers: [
    { value: 'sort_num', text: 'الترتيب', width: '100px' },
    { value: 'name', text: 'الاسم', copyable: true },
    { value: 'group', text: 'المجموعة' },
    { value: 'repeats', text: 'التكرار', width: '120px', copyable: true },
    { value: 'seventh', text: 'ركن الـ7', width: '120px', copyable: true },
    {
      value: 'total_repeats',
      text: 'كمية التكرار',
      width: '120px',
      copyable: true
    },
    {
      value: 'online_count',
      text: 'اونلاين',
      width: '120px',
      copyable: true
    },
    {
      value: 'repeat_cards.success',
      text: 'اخضر',
      width: '90px',
      copyable: true
    },
    {
      value: 'repeat_cards.warning',
      text: 'اصفر',
      width: '90px',
      copyable: true
    },
    {
      value: 'repeat_cards.error',
      text: 'احمر',
      width: '90px',
      copyable: true
    },

    { value: 'actions', text: '', sortable: false, width: '40px' }
  ],

  studentHeaders: [
    { value: 'date', text: 'التاريخ' },
    { value: 'name', text: 'السورة', width: '120px' },
    { value: 'repeats', text: 'التكرار', width: '120px' },
    { value: 'mark', text: 'العلامة', width: '120px' },
    { value: 'notes', text: 'ملاحظات', sortable: false },
    { value: 'actions', text: '', sortable: false, width: '40px' }
  ]
})

export const getters = {
  getField,

  filteredRepeats: (state) => {
    return state.repeats.filter((repeatRecord) => {
      return repeatRecord.name.toLowerCase().includes(state.filter.search)
    })
  },

  filters: (state) => {
    const filters = {
      returnPagesCount: !!state.filter.returnPagesCount
    }

    if (state.filter.dates) {
      filters.from = state.filter.dates[0]
      filters.to = state.filter.dates[1]
    }
    return filters
  }
}

export const mutations = {
  updateField,

  SET_REPEAT_LIST: (state, value) => (state.repeats = value),

  SET_STUDENT_REPEAT_LIST: (state, value) => (state.studentRepeats = value),

  SET_STUDENT_REPEAT_RECORD_LIST: (state, value) => {
    // sort value by date (desc) using lodash orderBy
    state.studentRepeatRecords = orderBy(value, ['date'], ['desc'])
  },
  SET_REPEAT_RECORD: (state, value) => (state.repeatRecord = value),

  RESET_REPEAT_RECORD: (state) => (state.repeatRecord = {})
}

export const actions = {
  async list(ctx) {
    try {
      const data = await this.$axios.$get('/repeats', {
        params: {
          ...ctx.getters.filters,
          ...ctx.rootGetters['group/groupParams']
        }
      })

      ctx.commit('SET_REPEAT_LIST', data)
    } catch (err) {}
  },

  async studentRepeats(ctx, studentId) {
    try {
      const data = await this.$axios.$get(`students/${studentId}/repeats`)

      ctx.commit('SET_STUDENT_REPEAT_LIST', data)

      return data
    } catch (err) {}
  },

  async studentRepeatRecords(ctx, studentId) {
    try {
      const data = await this.$axios.$get(
        `students/${studentId}/repeat-records`
      )

      ctx.commit('SET_STUDENT_REPEAT_RECORD_LIST', data)
    } catch (err) {}
  },

  async create(ctx, { studentId, body }) {
    try {
      await this.$axios.$post(`/students/${studentId}/repeat-records`, body)

      // show toaster message
      ctx.commit('SHOW_SUCCESS_MESSAGE', 'تم إضافة التكرار بنجاح', {
        root: true
      })
    } catch (err) {}
  },

  async get(ctx, repeatRecordId) {
    try {
      const data = await this.$axios.$get(`/repeat-records/${repeatRecordId}`)

      ctx.commit('SET_STUDENT', data)

      return data
    } catch (err) {}
  },

  async update(ctx) {
    try {
      const repeatRecordId = ctx.state.repeatRecord.id
      const repeatRecord = ctx.state.repeatRecord

      await this.$axios.$put(`/repeat-records/${repeatRecordId}`, repeatRecord)

      // show toaster message
      ctx.commit('SHOW_SUCCESS_MESSAGE', 'تم تعديل التكرار بنجاح', {
        root: true
      })

      ctx.dispatch('list')
    } catch (err) {}
  },

  async delete(ctx, ids) {
    try {
      await this.$axios.$delete(`/repeat-records/bulk-delete`, {
        data: { ids }
      })

      // show toaster message
      ctx.commit('SHOW_SUCCESS_MESSAGE', 'تم حذف التكرار بنجاح', {
        root: true
      })

      ctx.dispatch('list')
    } catch (err) {}
  }
}
