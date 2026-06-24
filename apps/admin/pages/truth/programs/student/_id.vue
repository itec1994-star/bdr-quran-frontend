<template>
  <div>
    <v-card>
      <v-card-title class="lighten py-4">
        <v-icon class="me-4 text-h1" color="primary">
          mdi-magnify-expand
        </v-icon>
        <div class="text-h4 font-weight-bold">
          تفاصيل برنامج الحقيقة لـ {{ student.name }}
        </div>
      </v-card-title>

      <v-card-text class="pt-6">
        <v-data-table
          :items="studentPrograms"
          :headers="studentHeaders"
          :loading="loading"
        >
          <template #[`item.date`]="{ item }">
            <c-chip color="dark" small>
              {{ item.date.split('T')[0] }}
            </c-chip>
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
            <c-btn-icon
              :href="`${$config.websiteUrl}/profile/${student.id}/truth/${item.id}`"
              target="_blank"
            >
              <v-icon>mdi-text-box-search-outline</v-icon>
            </c-btn-icon>
          </template>
        </v-data-table>
      </v-card-text>
    </v-card>
  </div>
</template>

<script>
import { createHelpers } from 'vuex-map-fields'

// two way binding for vuex data
const { mapFields: mapTruth } = createHelpers({
  getterType: 'truth-program/getField',
  mutationType: 'truth-program/updateField'
})

export default {
  data: () => ({
    loading: false,
    deleteLoading: false,

    student: {}
  }),

  async fetch() {
    this.loading = true

    const studentId = this.$route.params.id

    this.student = await this.$store.dispatch('student/get', studentId)

    await this.$store.dispatch('truth-program/studentPrograms', studentId)
    this.loading = false
  },

  head() {
    return {
      title: 'تفاصيل الحقيقة'
    }
  },

  computed: {
    ...mapTruth(['studentPrograms', 'studentHeaders'])
  },

  methods: {
    color(color) {
      return color === 'red'
        ? 'error'
        : color === 'green'
        ? 'success'
        : 'warning'
    }
  }
}
</script>

<style></style>
