<template>
  <v-card>
    <v-card-title class="lighten py-4">
      <v-icon class="me-4 text-h1" color="primary"> mdi-magnify-expand </v-icon>
      <div class="text-h4 font-weight-bold">تفاصيل التيكيتس</div>
    </v-card-title>

    <v-card-text class="pt-6">
      <v-row class="mb-0">
        <v-col cols="12" md="4">
          <c-search-field v-model="search"></c-search-field>
        </v-col>

        <v-col cols="12" md="6">
          <v-row>
            <v-col lg="6">
              <v-select v-model="selectedDate" filled :items="dateItems" />
            </v-col>

            <v-col v-if="selectedDate === 'تخصيص'" lg="6">
              <c-date-picker v-model="dates" range />
            </v-col>
          </v-row>
        </v-col>

        <v-col cols="12" md="2" class="d-flex align-end justify-end">
          <client-only>
            <copy-column-btn with-name :datatable="$refs.datatable" />
          </client-only>
        </v-col>
      </v-row>
      <v-data-table
        ref="datatable"
        :items="filteredTickets"
        :headers="headers"
        :loading="loading"
      >
        <template #[`item.name`]="{ item }">
          <div class="d-flex align-center my-3">
            <c-avatar
              :image-url="`${$config.baseURL}${item.image}` || undefined"
              icon="mdi-account-outline"
              class="me-4"
            ></c-avatar>

            <nuxt-link :to="`/truth/tickets/student/${item.id}`">
              <div class="dark--text subtitle-1 font-weight-medium">
                {{ item.name }}
              </div>
            </nuxt-link>
          </div>
        </template>

        <template #[`item.group`]="{ item }">
          <group-chip :group="item.group" />
        </template>

        <template #[`item.tickets`]="{ item }">
          <div class="d-flex align-center">
            <v-icon class="me-4 text-h1" color="info">
              mdi-ticket-percent-outline
            </v-icon>

            <span class="text-h4 font-weight-black info--text">
              {{ item.tickets | number('0,00') }}
            </span>
          </div>
        </template>

        <template #[`item.actions`]="{ item }">
          <c-action-menu>
            <v-list-item @click="openTicketsDialog(item.id)">
              <v-list-item-icon>
                <v-icon color="info">mdi-ticket-percent-outline</v-icon>
              </v-list-item-icon>
              <v-list-item-title>إضافة تيكيتس</v-list-item-title>
            </v-list-item>

            <v-list-item nuxt :to="`/truth/tickets/student/${item.id}`">
              <v-list-item-icon>
                <v-icon color="primary">mdi-text-box-outline</v-icon>
              </v-list-item-icon>
              <v-list-item-title>عرض التفاصيل</v-list-item-title>
            </v-list-item>
          </c-action-menu>
        </template>
      </v-data-table>
    </v-card-text>

    <tickets-dialog
      v-if="ticketsDialog"
      v-model="ticketsDialog"
      :student-id="studentId"
    />
  </v-card>
</template>

<script>
import { createHelpers } from 'vuex-map-fields'
import { watchSelectedGroup } from '~/mixins/index'

// two way binding for vuex data
const { mapFields: mapTruth } = createHelpers({
  getterType: 'truth-tickets/getField',
  mutationType: 'truth-tickets/updateField'
})

export default {
  mixins: [watchSelectedGroup],

  data: () => ({
    loading: false,

    dateItems: ['تراكمي', 'اليوم', 'الأمس', 'تخصيص'],

    selectedDate: 'تراكمي',

    ticketsDialog: false,
    studentId: undefined
  }),

  async fetch() {
    this.loading = true

    await this.$store.dispatch('truth-tickets/list')

    this.loading = false
  },

  head() {
    return {
      title: 'انتاج رمضان'
    }
  },

  computed: {
    ...mapTruth(['tickets', 'headers', 'filter.search', 'filter.dates']),

    filteredTickets() {
      return this.$store.getters['truth-tickets/filteredTickets']
    }
  },

  watch: {
    selectedDate(value) {
      let date
      switch (value) {
        case 'تراكمي':
          this.dates = []
          break

        case 'اليوم':
          date = new Date().toISOString().split('T')[0]

          this.dates = [date, date]
          break

        case 'الأمس':
          date = new Date(new Date().setDate(new Date().getDate() - 1))
            .toISOString()
            .split('T')[0]
          this.dates = [date, date]
          break

        default:
          break
      }
    },

    dates() {
      this.$fetch()
    }
  },

  methods: {
    openTicketsDialog(studentId) {
      this.studentId = studentId

      this.ticketsDialog = true
    }
  }
}
</script>

<style></style>
