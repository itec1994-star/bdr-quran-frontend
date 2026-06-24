<template>
  <div>
    <v-card>
      <v-card-title class="lighten py-4">
        <v-icon class="me-4 text-h1" color="primary">
          mdi-magnify-expand
        </v-icon>

        <div class="text-h4 font-weight-bold">
          تفاصيل التيكيتس لـ {{ student.name }}
        </div>

        <!-- <c-btn c-btn small light color="primary" v-bind="attrs" v-on="on">
          <v-icon left> mdi-plus </v-icon>
          إضافة تيكيتس
        </c-btn> -->
      </v-card-title>

      <v-card-text class="pt-6">
        <v-data-table
          :items="studentTickets"
          :headers="studentHeaders"
          :loading="loading"
        >
          <template #[`item.date`]="{ item }">
            <c-chip color="dark" small>
              {{ item.date.split('T')[0] }}
            </c-chip>
          </template>

          <template #[`item.category`]="{ item }">
            <c-chip v-if="item.category === 'custom'" color="primary" small>
              مخصص
            </c-chip>

            <c-chip v-else-if="item.category === 'spend'" color="warning" small>
              شراء
            </c-chip>

            <c-chip v-else color="dark" small> برنامج </c-chip>
          </template>

          <template #[`item.tickets`]="{ item }">
            <div class="d-flex align-center">
              <v-icon class="me-4 text-h1" color="info">
                mdi-ticket-percent-outline
              </v-icon>

              <span class="text-h4 font-weight-black info--text">
                {{ item.tickets }}
              </span>
            </div>
          </template>

          <template #[`item.actions`]="{ item }">
            <c-action-menu
              v-if="['custom', 'spend'].includes(item.category)"
              is-edit
              is-delete
              @edit="openTicketsDialog(item.id)"
              @delete="deleteTruthTicket(item.id)"
            />
          </template>
        </v-data-table>
      </v-card-text>
    </v-card>

    <tickets-dialog
      v-if="ticketsDialog"
      v-model="ticketsDialog"
      :ticket-id="activeItem"
    />
  </div>
</template>

<script>
import { createHelpers } from 'vuex-map-fields'

// two way binding for vuex data
const { mapFields: mapTruth } = createHelpers({
  getterType: 'truth-tickets/getField',
  mutationType: 'truth-tickets/updateField'
})

export default {
  data: () => ({
    loading: false,
    deleteLoading: false,

    student: {},

    activeItem: null,
    ticketsDialog: false
  }),

  async fetch() {
    this.loading = true

    const studentId = this.$route.params.id

    this.student = await this.$store.dispatch('student/get', studentId)

    await this.$store.dispatch('truth-tickets/studentTickets', studentId)
    this.loading = false
  },

  head() {
    return {
      title: 'تفاصيل التكتس'
    }
  },

  computed: {
    ...mapTruth(['studentTickets', 'studentHeaders'])
  },

  watch: {
    ticketsDialog(val) {
      // refresh data after closing dialog
      if (!val) this.$fetch()
    }
  },

  methods: {
    color(color) {
      return color === 'red'
        ? 'error'
        : color === 'green'
        ? 'success'
        : 'warning'
    },

    openTicketsDialog(id) {
      this.activeItem = id
      this.ticketsDialog = true
    },

    async deleteTruthTicket(id) {
      try {
        await this.$store.dispatch('truth-tickets/delete', id)

        close()

        this.$fetch()
      } catch (error) {}
    }
  }
}
</script>

<style></style>
