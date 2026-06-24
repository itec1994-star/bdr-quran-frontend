import { orderBy } from 'lodash'
import { getField, updateField } from 'vuex-map-fields'

export const state = () => ({
  tickets: [],

  studentTickets: [],

  filter: { search: '', dates: null },

  paginationOptions: { sortBy: ['sort_num'], sortDesc: [false] },

  headers: [
    { value: 'sort_num', text: 'الترتيب', width: '100px' },
    { value: 'name', text: 'الاسم', copyable: true },
    { value: 'group', text: 'المجموعة' },
    {
      value: 'tickets',
      text: 'التيكيتس',
      copyable: true
    },
    { value: 'actions', text: '', sortable: false, width: '40px' }
  ],

  studentHeaders: [
    { value: 'date', text: 'التاريخ' },
    { value: 'category', text: 'النوع' },
    { value: 'tickets', text: 'التيكيتس' },
    { value: 'details', text: 'ملاحظات' },
    { value: 'actions', text: '', sortable: false, width: '40px' }
  ]
})

export const getters = {
  getField,

  filters: (state) =>
    state.filter.dates
      ? {
          from: state.filter.dates[0],
          to: state.filter.dates[1]
        }
      : {},

  filteredTickets: (state) => {
    return state.tickets.filter((ticket) => {
      return ticket.name.toLowerCase().includes(state.filter.search)
    })
  }
}

export const mutations = {
  updateField,

  SET_TRUTH_TICKET_LIST: (state, value) => (state.tickets = value),

  SET_STUDENT_TICKET_LIST: (state, res) => {
    // sort value by date (desc) using lodash orderBy
    state.studentTickets = orderBy(res, ['date'], ['desc'])
  }
}

export const actions = {
  async list(ctx) {
    try {
      const data = await this.$axios.$get('/truth-tickets', {
        params: {
          ...ctx.getters.filters,
          ...ctx.rootGetters['group/groupParams']
        }
      })

      ctx.commit('SET_TRUTH_TICKET_LIST', data)
    } catch (err) {}
  },

  async studentTickets(ctx, studentId) {
    try {
      const data = await this.$axios.$get(
        `truth-tickets/by-student/${studentId}`
      )

      ctx.commit('SET_STUDENT_TICKET_LIST', data)
    } catch (err) {}
  },

  async get(ctx, ticketId) {
    try {
      return await this.$axios.$get(`truth-tickets/${ticketId}`)
    } catch (err) {}
  },

  async create(ctx, { studentId, ticket }) {
    try {
      const data = await this.$axios.$post(`truth-tickets`, {
        student_id: studentId,
        ...ticket
      })

      ctx.dispatch('list')

      return data
    } catch (err) {}
  },

  async update(ctx, ticket) {
    try {
      const data = await this.$axios.$put(`truth-tickets/${ticket.id}`, ticket)

      ctx.dispatch('list')

      return data
    } catch (err) {}
  },

  async delete(ctx, ticketId) {
    try {
      await this.$axios.$delete(`truth-tickets/${ticketId}`)

      ctx.dispatch('list')
    } catch (err) {}
  }
}
