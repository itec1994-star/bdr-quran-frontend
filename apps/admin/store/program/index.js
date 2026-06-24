import dayjs from 'dayjs'
import { getField, updateField } from 'vuex-map-fields'

export const state = () => ({
  from: '',
  to: '',

  programs: [],
  studentPrograms: [],

  filters: { search: '', week: 0, dates: [] },

  paginationOptions: { sortBy: ['sort_num'], sortDesc: [false] },

  headers: [
    { value: 'sort_num', align: ' d-none', text: 'الترتيب', width: '100px' },
    {
      value: 'name',
      text: 'الاسم',
      align: 'sticky-column',
      width: '150px',
      copyable: true
    },
    { value: 'group', align: ' d-none', width: '120px', text: 'المجموعة' },
    {
      value: 'programs_result.programs_count',
      text: 'عدد البرامج',
      width: '120px',
      copyable: true
    },
    {
      value: 'programs_result.points',
      text: 'العلامة',
      width: '120px',
      copyable: true
    },
    {
      value: 'programs_result.faraed',
      text: 'فرائض',
      width: '120px',
      copyable: true
    },
    {
      value: 'programs_result.sunan',
      text: 'سنن',
      width: '120px',
      align: ' d-none',
      copyable: true
    },
    {
      value: 'programs_result.tahajud',
      text: 'تهجد',
      width: '120px',
      align: ' d-none',
      copyable: true
    },
    {
      value: 'programs_result.duha',
      text: 'ضحى',
      width: '100px',
      align: ' d-none',
      copyable: true
    },
    {
      value: 'programs_result.awabeen',
      text: 'أوابين',
      width: '100px',
      align: ' d-none',
      copyable: true
    },
    {
      value: 'programs_result.witr',
      text: 'وتر',
      width: '100px',
      align: ' d-none',
      copyable: true
    },
    {
      value: 'programs_result.qiam',
      text: 'قيام',
      width: '150px',
      copyable: true
    },
    {
      value: 'programs_result.mokoth_count',
      text: 'مكوث',
      width: '100px',
      copyable: true
    },
    {
      value: 'programs_result.bakarah',
      text: 'بقرة',
      width: '100px',
      copyable: true
    },
    {
      value: 'programs_result.anaam',
      text: 'أنعام',
      width: '100px',
      copyable: true
    },
    {
      value: 'programs_result.siam',
      text: 'صيام',
      width: '100px',
      align: ' d-none',
      copyable: true
    },
    {
      value: 'programs_result.awrad',
      text: 'ذكر',
      width: '150px',
      align: ' d-none',
      copyable: true
    },
    {
      value: 'programs_result.hifz',
      text: 'حفظ',
      width: '150px',
      copyable: true
    },
    {
      value: 'programs_result.lost_time',
      text: 'حفظ',
      width: '150px',
      copyable: true
    },
    {
      value: 'programs_result.mokoth_duha',
      text: 'مكوث الضحى',
      width: '100px',
      align: ' d-none',
      copyable: true
    },
    { value: 'actions', text: '', sortable: false, width: '40px' }
  ],
  studentHeaders: []
})

export const getters = {
  getField,

  filteredPrograms: (state) => {
    return state.programs?.filter((program) => {
      return program.name.toLowerCase().includes(state.filters.search)
    })
  },

  studentsWithPrograms: (state) => {
    return state.programs.filter((program) => !!program.programs_result)
  },

  studentsWithNoPrograms: (state) => {
    return state.programs.filter((program) => !program.programs_result)
  },

  filters: (state) => {
    if (~state.filters.week) return { week: state.filters.week }
    return { from: state.filters.dates[0], to: state.filters.dates[1] }
  },

  expectedCount: (state) => {
    const from = new Date(state.from)
    const today = new Date()

    const to = Math.min(today, new Date(state.to))

    return dayjs(to).diff(from, 'day') + 1
  },

  missingPrograms: (state, getters) =>
    getters.expectedCount - state.programs.length
}

export const mutations = {
  updateField,

  SET_PROGRAM_LIST: (state, { students, from, to }) => {
    state.programs = students
    state.from = from
    state.to = to
  },

  SET_STUDENT_PROGRAM_LIST: (state, res) => (state.studentDetails = res),

  UPDATE_COLUMN_VISIBILITY: (state, column) => {
    console.log(column)

    // search for the column
    const index = state.headers.findIndex((header) => header.value === column)

    const header = state.headers[index]

    // if align === "d-none" => remove it, otherwiseL add it
    if (header.align === ' d-none') header.align = ''
    else header.align = ' d-none'

    state.headers.splice(index, 1, header)

    console.log(state.headers)
  }
}

export const actions = {
  async list(ctx) {
    try {
      const data = await this.$axios.$get(`/normal-programs`, {
        params: {
          ...ctx.getters.filters,
          ...ctx.rootGetters['group/groupParams']
        }
      })

      ctx.commit('SET_PROGRAM_LIST', data)
    } catch (err) {}
  },

  async listByStudent(ctx, studentId) {
    try {
      const data = await this.$axios.$get(
        `/normal-programs/by-student/${studentId}`
      )

      ctx.commit('SET_STUDENT_PROGRAM_LIST', data)
    } catch (err) {}
  }
}
