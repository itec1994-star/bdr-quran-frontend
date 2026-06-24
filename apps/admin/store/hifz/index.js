import { orderBy } from 'lodash'
import { getField, updateField } from 'vuex-map-fields'

export const state = () => ({
  hifz: [],

  studentList: [],

  hifzDetails: {},

  filter: { search: '', dates: null },

  paginationOptions: { sortBy: ['sort_num'], sortDesc: [false] },

  headers: [
    { value: 'sort_num', text: 'الترتيب', width: '100px' },
    { value: 'name', text: 'الانتاج', copyable: true },
    { value: 'group', text: 'المجموعة' },
    {
      value: 'hifz.new_pages',
      text: 'جديد الموعد',
      width: '120px',
      copyable: true
    },
    { value: 'hifz.old_pages', text: 'القديم', width: '120px', copyable: true },
    { value: 'hifz.rabt_pages', text: 'الربط', width: '120px', copyable: true },
    { value: 'actions', text: '', sortable: false, width: '40px' }
  ],

  studentHeaders: [
    { value: 'date', text: 'التاريخ' },
    { value: 'new_pages', text: 'الجديد', width: '120px' },
    { value: 'old_pages', text: 'القديم', width: '120px' },
    { value: 'rabt_pages', text: 'الربط', width: '120px' },
    { value: 'name', text: 'السورة', width: '160px' },
    { value: 'onlines', text: 'اونلاين', width: '120px' },
    { value: 'points', text: 'النقاط', width: '120px' },
    { value: 'details', text: 'التفاصيل', sortable: false },
    { value: 'actions', text: '', sortable: false, width: '40px' }
  ]
})

export const getters = {
  getField,

  filteredHifz: (state) => {
    return state.hifz.filter((hifzRecord) => {
      return hifzRecord.name.toLowerCase().includes(state.filter.search)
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

  SET_HIFZ_LIST: (state, value) => (state.hifz = value),

  SET_STUDENT_HIFZ_LIST: (state, value) => {
    state.studentList = orderBy(value, ['date'], ['desc'])
  },

  SET_HIFZ_DETAILS: (state, value) => (state.hifzDetails = value),

  RESET_HIFZ_DETAILS: (state) => (state.hifzDetails = {})
}

export const actions = {
  async list(ctx) {
    try {
      // const dates = ctx.state.filter.dates

      const data = await this.$axios.$get('/quran-records', {
        params: {
          ...ctx.getters.filters,
          ...ctx.rootGetters['group/groupParams']
        }
      })

      ctx.commit('SET_HIFZ_LIST', data)
    } catch (err) {}
  },

  async studentList(ctx, quranRecordId) {
    try {
      const data = await this.$axios.$get(
        `students/${quranRecordId}/quran-records`
      )

      ctx.commit('SET_STUDENT_HIFZ_LIST', data)
    } catch (err) {}
  },

  async create(ctx, payload) {
    await this.$axios.$post('/quran-records', payload)

    // show toaster message
    ctx.commit('SHOW_SUCCESS_MESSAGE', 'تم إضافة الانتاج بنجاح', {
      root: true
    })
  },

  async get(ctx, quranRecordId) {
    try {
      const data = await this.$axios.$get(`/quran-records/${quranRecordId}`)

      ctx.commit('SET_STUDENT', data)

      return data
    } catch (err) {}
  },

  async update(ctx) {
    try {
      const quranRecordId = ctx.state.hifzDetails.id
      const hifzDetails = ctx.state.hifzDetails

      await this.$axios.$put(`/quran-records/${quranRecordId}`, hifzDetails)

      // show toaster message
      ctx.commit('SHOW_SUCCESS_MESSAGE', 'تم تعديل الانتاج بنجاح', {
        root: true
      })

      ctx.dispatch('list')
    } catch (err) {}
  },

  async delete(ctx, ids) {
    try {
      await this.$axios.$delete(`/quran-records/bulk-delete`, { data: { ids } })

      // show toaster message
      ctx.commit('SHOW_SUCCESS_MESSAGE', 'تم حذف الانتاج بنجاح', {
        root: true
      })

      ctx.dispatch('list')
    } catch (err) {}
  }
}
