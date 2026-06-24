import { orderBy } from 'lodash'
import { getField, updateField } from 'vuex-map-fields'
import dayjs from 'dayjs'
export const state = () => ({
  programs: [],

  studentPrograms: [],
  studentStatistics: {},

  filter: { search: '', dates: null },

  paginationOptions: { sortBy: ['sort_num'], sortDesc: [false] },

  headers: [
    { value: 'sort_num', text: 'الترتيب', width: '100px' },
    { value: 'name', text: 'الاسم', copyable: true, width: '200px' },
    { value: 'group', text: 'المجموعة' },
    {
      value: 'ramadan_programs_count',
      text: 'عدد البرامج',
      width: '120px',
      copyable: true
    },
    {
      value: 'ramadan_programs_avg_mark',
      text: 'وسطي العلامة',
      width: '120px',
      copyable: true
    },
    {
      value: 'ramadan_programs_sum_new_pages',
      text: 'صفحات الجديد',
      width: '120px',
      copyable: true
    },
    {
      value: 'ramadan_programs_sum_tikrar_pages',
      text: 'تحضير سرد',
      width: '120px',
      copyable: true
    },
    {
      value: 'ramadan_programs_sum_tahlil',
      text: 'تهليل',
      width: '120px',
      copyable: true
    },
    {
      value: 'ramadan_programs_sum_e_siam',
      text: 'الصيام الالكتروني',
      width: '120px',
      copyable: true
    },
    {
      value: 'ramadan_programs_sum_tilaweh',
      text: 'تلاوة',
      width: '120px',
      copyable: true
    },
    {
      value: 'ramadan_programs_sum_tilaweh_m',
      text: 'تلاوة مجودة',
      width: '120px',
      copyable: true
    },
    { value: 'actions', text: '', sortable: false, width: '40px' }
  ],

  studentHeaders: [
    { value: 'date', text: 'التاريخ' },
    { value: 'program', text: 'البرنامج' },
    { value: 'suhbah', text: 'صحبة' },
    { value: 'new', text: 'الجديد' },
    { value: 'e_siam', text: 'الصيام الالكتروني' },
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

  SET_RAMADAN_PROGRAM_LIST: (state, value) => (state.programs = value),

  SET_STUDENT_PROGRAM_LIST: (state, res) => {
    // sort value by date (desc) using lodash orderBy
    state.studentPrograms = orderBy(res.list, ['date'], ['desc'])

    state.studentStatistics = res.statistics
  }
}

export const actions = {
  async list(ctx) {
    try {
      const data = await this.$axios.$get('/ramadan-programs', {
        params: {
          ...ctx.getters.filters,
          ...ctx.rootGetters['group/groupParams']
        }
      })

      ctx.commit('SET_RAMADAN_PROGRAM_LIST', data)
    } catch (err) {}
  },

  async studentPrograms(ctx, studentId) {
    try {
      const data = await this.$axios.$get(
        `ramadan-programs/by-student/${studentId}`,
        {
          params: {
            from: '2025-03-01', // get year of 2025
            to: dayjs().endOf('year').format('YYYY-MM-DD')
          }
        }
      )

      ctx.commit('SET_STUDENT_PROGRAM_LIST', data)
    } catch (err) {}
  }
}
