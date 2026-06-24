import { getField, updateField } from 'vuex-map-fields'

const defaultStudent = {
  name: undefined,
  group: undefined,
  secret_code: undefined,
  seventh_rule_flag: true,
  sort_num: undefined,
  idle: false,
  permissions: []
}

export const state = () => ({
  students: [],

  student: { ...defaultStudent },

  filter: { search: '' },

  paginationOptions: { sortBy: ['student_name'], sortDesc: [false] },

  headers: [
    { value: 'sort_num', text: 'الترتيب', width: '100px' },
    { value: 'name', text: 'اسم الطالب', copyable: true },
    { value: 'group', text: 'المجموعة', copyable: true },
    { value: 'secret_code', text: 'الرمز السري', copyable: true },
    { value: 'idle', text: 'الحالة' },
    { value: 'records_sum_points', text: 'النقاط', copyable: true },
    {
      value: 'achievements.bronze',
      text: 'برونز',
      width: '100px',
      copyable: true,
      isAchievementFeature: true
    },
    {
      value: 'achievements.silver',
      text: 'فضي',
      width: '100px',
      copyable: true,
      isAchievementFeature: true
    },
    {
      value: 'achievements.gold',
      text: 'ذهبي',
      width: '100px',
      copyable: true,
      isAchievementFeature: true
    },
    {
      value: 'achievements.platinum',
      text: 'الماسي',
      width: '100px',
      copyable: true,
      isAchievementFeature: true
    },
    { value: 'actions', text: '', sortable: false, width: '40px' }
  ]
})

export const getters = {
  getField,

  filteredStudent: (state) => {
    return state.students.filter((student) => {
      return student.name.toLowerCase().includes(state.filter.search)
    })
  },

  studentInfo: (state) => ({
    name: state.student.name,
    group: state.student.group,
    secret_code: state.student.secret_code,
    seventh_rule_flag: state.student.seventh_rule_flag,
    sort_num: state.student.secret_code,
    idle: state.student.idle
  })
}

export const mutations = {
  updateField,

  SET_STUDENT_LIST: (state, value) => (state.students = value),

  SET_STUDENT: (state, value) => (state.student = value),

  RESET_STUDENT: (state) =>
    (state.student = { ...defaultStudent, permissions: [] })
}

export const actions = {
  async list(ctx) {
    try {
      const data = await this.$axios.$get(`/students`, {
        params: { ...ctx.rootGetters['group/groupParams'] }
      })

      ctx.commit('SET_STUDENT_LIST', data)

      return data
    } catch (err) {}
  },

  async lookup(ctx) {
    try {
      const data = await this.$axios.$get(`/students/lookup`)

      return data
    } catch (err) {}
  },

  async delete(ctx, studentId) {
    try {
      await this.$axios.$delete(`/students/${studentId}`)

      // show toaster message
      ctx.commit('SHOW_SUCCESS_MESSAGE', 'تم حذف الطالب بنجاح', {
        root: true
      })
    } catch (err) {}
  },

  async get(ctx, studentId) {
    try {
      const data = await this.$axios.$get(`/students/${studentId}`)

      ctx.commit('SET_STUDENT', data)

      return data
    } catch (err) {}
  },

  async update(ctx) {
    try {
      const studentId = ctx.state.student.id
      const student = ctx.state.student

      await this.$axios.$put(`/students/${studentId}`, student)

      // show toaster message
      ctx.commit('SHOW_SUCCESS_MESSAGE', 'تمت تعديل الطالب بنجاح', {
        root: true
      })

      ctx.dispatch('list')
    } catch (err) {}
  },

  async setIdle(ctx, idle) {
    try {
      const studentId = ctx.state.student.id
      const student = ctx.state.student

      await this.$axios.$put(`/students/${studentId}`, { ...student, idle })

      const message = idle ? 'تم تعطيل الطالب بنجاح' : 'تم تفعيل الطالب بنجاح'

      // show toaster message
      ctx.commit('SHOW_SUCCESS_MESSAGE', message, { root: true })
    } catch (err) {}
  },

  async create(ctx) {
    try {
      const student = ctx.state.student

      await this.$axios.$post(`/students`, student)

      // show toaster message
      ctx.commit('SHOW_SUCCESS_MESSAGE', 'تمت إضافة طالب بنجاح', {
        root: true
      })

      ctx.dispatch('list')
    } catch (err) {}
  },

  async syncPermissions(ctx) {
    const studentId = ctx.state.student.id
    const permissions = ctx.state.student.permissions

    const res = await this.$axios.$post(`/students/${studentId}/permissions`, {
      permissions
    })

    // show toaster message
    ctx.commit('SHOW_SUCCESS_MESSAGE', 'تم تعديل صلاحيات الطالب بنجاح', {
      root: true
    })

    return res
  }
}
