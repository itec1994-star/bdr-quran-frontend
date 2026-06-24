import { getField, updateField } from 'vuex-map-fields'

const defaultGroup = {
  name: undefined,
  slug: undefined,
  level: undefined,
  permissions: []
}

export const state = () => ({
  groups: [],

  group: { ...defaultGroup },

  filter: { search: '', group: '' },

  selectedGroup: undefined,
  groupStudents: [],
  teacherAssignments: [],
  teacherCandidates: [],
  teams: [],
  teamForm: { id: null, name: '' },

  headers: [
    { value: 'slug', text: 'اسم المجموعة' },
    { value: 'name', text: 'الاسم ضمن الرابط' },
    { value: 'level', text: 'المستوى' },
    { value: 'actions', text: '', sortable: false, width: '40px' }
  ]
})

export const getters = {
  getField,

  groupParams: (state) => ({
    group: state.selectedGroup
  }),

  groupsList: (state) =>
    state.groups.map((group) => ({
      text: group.slug,
      value: group.name
    })),

  filteredGroups: (state, getters, rootState, rootGetters) => {
    const permissions = rootGetters.permissions

    return state.groups
      .filter((group) => permissions.includes(group.name))

      .map((group) => ({
        text: group.slug,
        value: group.name
      }))
  }
}

export const mutations = {
  updateField,

  SET_GROUP_LIST: (state, value) => (state.groups = value),

  SET_GROUP: (state, value) => (state.group = value),

  RESET_GROUP: (state) => (state.group = { ...defaultGroup }),

  SET_GROUP_PERMISSIONS: (state, value) => (state.group.permissions = value),

  UPDATE_SELECTED_GROUP(state, value) {
    state.selectedGroup = value

    const yearAfterToday = new Date()
    yearAfterToday.setFullYear(yearAfterToday.getFullYear() + 1)

    this.$cookies.set('selectedGroup', value, {
      expires: yearAfterToday
    })
  },
  SET_GROUP_STUDENTS: (state, value) => (state.groupStudents = value),
  SET_TEACHER_ASSIGNMENTS: (state, value) => (state.teacherAssignments = value),
  SET_TEACHER_CANDIDATES: (state, value) => (state.teacherCandidates = value),
  SET_TEAMS: (state, value) => (state.teams = value),
  SET_TEAM_FORM: (state, value) => (state.teamForm = value),
  RESET_TEAM_FORM: (state) => (state.teamForm = { id: null, name: '' })
}

export const actions = {
  async list(ctx) {
    try {
      const data = await this.$axios.$get(`/groups`)

      ctx.commit('SET_GROUP_LIST', data)
    } catch (err) {}
  },

  async delete(ctx, payload) {
    try {
      await this.$axios.$delete(`/groups/${payload.id}`, {
        data: {
          confirm: payload.confirm
        }
      })

      ctx.commit('SHOW_SUCCESS_MESSAGE', 'تم حذف المجموعة بنجاح', {
        root: true
      })

      ctx.dispatch('list')
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        'تعذر حذف المجموعة. يرجى التأكد من عدم وجود طلاب أو مدرسين.'
      ctx.commit('SHOW_ERROR_MESSAGE', message, { root: true })
      throw err
    }
  },

  async get(ctx) {
    try {
      const groupId = ctx.state.group.id
      const data = await this.$axios.$get(`/groups/${groupId}`)

      ctx.commit('SET_GROUP', data)
    } catch (err) {}
  },

  async update(ctx) {
    try {
      const group = ctx.state.group

      await this.$axios.$put(`/groups/${group.id}`, group)

      // show toaster message
      ctx.commit('SHOW_SUCCESS_MESSAGE', 'تم تعديل المجموعة بنجاح', {
        root: true
      })

      ctx.dispatch('list')
    } catch (err) {}
  },

  async create(ctx) {
    try {
      const group = ctx.state.group

      await this.$axios.$post(`/groups`, group)

      // show toaster message
      ctx.commit('SHOW_SUCCESS_MESSAGE', 'تم إضافة مجموعة بنجاح', {
        root: true
      })

      ctx.dispatch('list')
    } catch (err) {}
  },

  async loadPermissions(ctx, groupId) {
    try {
      const data = await this.$axios.$get(`/groups/${groupId}/permissions`)

      ctx.commit('SET_GROUP_PERMISSIONS', data)
    } catch (err) {}
  },

  async syncPermissions(ctx) {
    try {
      const groupId = ctx.state.group.id
      const permissions = ctx.state.group.permissions

      const res = await this.$axios.$post(`/groups/${groupId}/permissions`, {
        permissions
      })

      ctx.commit('SHOW_SUCCESS_MESSAGE', 'تم تعديل صلاحيات المجموعة بنجاح', {
        root: true
      })

      return res
    } catch (err) {}
  },

  async loadStudents(ctx) {
    try {
      const groupName = ctx.state.group.name
      const data = await this.$axios.$get(`/students`, {
        params: { group: groupName }
      })
      ctx.commit('SET_GROUP_STUDENTS', data)
    } catch (err) {}
  },

  async bulkCreateStudents(ctx, students) {
    try {
      const groupId = ctx.state.group.id
      const res = await this.$axios.$post(
        `/groups/${groupId}/students/bulk-create`,
        {
          students
        }
      )
      ctx.dispatch('loadStudents')
      return res
    } catch (err) {}
  },

  async bulkDeleteStudents(ctx, studentIds) {
    try {
      const groupId = ctx.state.group.id
      const ids = Array.isArray(studentIds)
        ? studentIds
        : studentIds?.studentIds || studentIds?.student_ids || []
      const confirm = Array.isArray(studentIds)
        ? undefined
        : studentIds?.confirm

      await this.$axios.$delete(`/groups/${groupId}/students/bulk-delete`, {
        data: { student_ids: ids, confirm }
      })
      ctx.dispatch('loadStudents')
    } catch (err) {
      const message = err?.response?.data?.message || 'تعذر حذف الطلاب'
      ctx.commit('SHOW_ERROR_MESSAGE', message, { root: true })
      throw err
    }
  },

  async bulkMoveStudents(ctx, { targetGroupId, studentIds }) {
    try {
      await this.$axios.$patch(`/groups/${targetGroupId}/students/bulk-move`, {
        student_ids: studentIds
      })
      ctx.dispatch('loadStudents')
    } catch (err) {}
  },

  async loadTeacherAssignments(ctx) {
    try {
      const groupId = ctx.state.group.id
      const data = await this.$axios.$get(`/groups/${groupId}/teachers`)
      ctx.commit('SET_TEACHER_ASSIGNMENTS', data)
    } catch (err) {}
  },

  async loadTeacherCandidates(ctx) {
    try {
      const groupId = ctx.state.group.id
      const data = await this.$axios.$get(
        `/groups/${groupId}/teacher-candidates`
      )
      ctx.commit('SET_TEACHER_CANDIDATES', data)
    } catch (err) {}
  },

  async fetchStudentsByGroup(ctx, groupName) {
    try {
      const data = await this.$axios.$get(`/students`, {
        params: { group: groupName }
      })
      return data
    } catch (err) {
      return []
    }
  },

  async addTeacherRole(ctx, { studentId, role }) {
    try {
      const groupId = ctx.state.group.id
      await this.$axios.$post(`/groups/${groupId}/teachers`, {
        student_id: studentId,
        role
      })
      ctx.dispatch('loadTeacherAssignments')
      // refresh current user's permissions for filtered groups
      const userId = ctx.rootState.user?.id
      if (userId) {
        const permissions = await this.$axios.$get(
          `/students/${userId}/permissions`
        )
        ctx.commit('SET_PERMISSIONS', permissions, { root: true })
      }
    } catch (err) {
      const message = err?.response?.data?.message || 'تعذر إضافة المدرس'
      ctx.commit('SHOW_ERROR_MESSAGE', message, { root: true })
      throw err
    }
  },

  async removeTeacherRole(ctx, { studentId, role }) {
    try {
      const groupId = ctx.state.group.id
      await this.$axios.$delete(`/groups/${groupId}/teachers`, {
        data: { student_id: studentId, role }
      })
      ctx.dispatch('loadTeacherAssignments')
      const userId = ctx.rootState.user?.id
      if (userId) {
        const permissions = await this.$axios.$get(
          `/students/${userId}/permissions`
        )
        ctx.commit('SET_PERMISSIONS', permissions, { root: true })
      }
    } catch (err) {
      const message = err?.response?.data?.message || 'تعذر إزالة المدرس'
      ctx.commit('SHOW_ERROR_MESSAGE', message, { root: true })
      throw err
    }
  },

  async bulkRemoveTeachers(ctx, studentIds) {
    const groupId = ctx.state.group.id
    const ids = Array.isArray(studentIds)
      ? studentIds
      : studentIds?.studentIds || studentIds?.student_ids || []

    if (!ids.length) return

    for (const id of ids) {
      await this.$axios.$delete(`/groups/${groupId}/teachers`, {
        data: { student_id: id }
      })
    }

    await ctx.dispatch('loadTeacherAssignments')
    await ctx.dispatch('loadTeacherCandidates')

    const userId = ctx.rootState.user?.id
    if (userId) {
      const permissions = await this.$axios.$get(
        `/students/${userId}/permissions`
      )
      ctx.commit('SET_PERMISSIONS', permissions, { root: true })
    }
  },

  // Teams
  async loadTeams(ctx) {
    try {
      const groupId = ctx.state.group.id
      const data = await this.$axios.$get(`/groups/${groupId}/teams`)
      ctx.commit('SET_TEAMS', data)
    } catch (err) {}
  },

  async createTeam(ctx, name) {
    try {
      const groupId = ctx.state.group.id
      await this.$axios.$post(`/groups/${groupId}/teams`, { name })
      ctx.dispatch('loadTeams')
    } catch (err) {
      const message = err?.response?.data?.message || 'تعذر إنشاء الفريق'
      ctx.commit('SHOW_ERROR_MESSAGE', message, { root: true })
      throw err
    }
  },

  async updateTeam(ctx, { teamId, name }) {
    try {
      const groupId = ctx.state.group.id
      await this.$axios.$put(`/groups/${groupId}/teams/${teamId}`, { name })
      ctx.dispatch('loadTeams')
    } catch (err) {
      const message = err?.response?.data?.message || 'تعذر تعديل الفريق'
      ctx.commit('SHOW_ERROR_MESSAGE', message, { root: true })
      throw err
    }
  },

  async deleteTeam(ctx, teamId) {
    try {
      const groupId = ctx.state.group.id
      await this.$axios.$delete(`/groups/${groupId}/teams/${teamId}`)
      ctx.dispatch('loadTeams')
      ctx.dispatch('loadStudents')
    } catch (err) {
      const message = err?.response?.data?.message || 'تعذر حذف الفريق'
      ctx.commit('SHOW_ERROR_MESSAGE', message, { root: true })
      throw err
    }
  },

  async assignStudentsToTeam(ctx, { teamId, studentIds }) {
    try {
      const groupId = ctx.state.group.id
      await this.$axios.$post(`/groups/${groupId}/teams/${teamId}/members`, {
        student_ids: studentIds
      })
      ctx.dispatch('loadTeams')
      ctx.dispatch('loadStudents')
    } catch (err) {
      const message = err?.response?.data?.message || 'تعذر إضافة الأعضاء'
      ctx.commit('SHOW_ERROR_MESSAGE', message, { root: true })
      throw err
    }
  },

  async removeStudentsFromTeam(ctx, { teamId, studentIds }) {
    try {
      const groupId = ctx.state.group.id
      await this.$axios.$delete(`/groups/${groupId}/teams/${teamId}/members`, {
        data: { student_ids: studentIds }
      })
      ctx.dispatch('loadTeams')
      ctx.dispatch('loadStudents')
    } catch (err) {
      const message = err?.response?.data?.message || 'تعذر إزالة الأعضاء'
      ctx.commit('SHOW_ERROR_MESSAGE', message, { root: true })
      throw err
    }
  }
}
