<template>
  <v-card>
    <v-card-title class="lighten py-4">
      <v-icon class="me-4 text-h1" color="primary">
        mdi-file-sync-outline
      </v-icon>
      <div class="text-h4 font-weight-bold">برامج رمضان</div>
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
            <copy-column-btn :datatable="$refs.datatable" />
          </client-only>
        </v-col>
      </v-row>
      <v-data-table
        ref="datatable"
        :items="filteredPrograms"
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

            <nuxt-link :to="`ramadan/student/${item.id}`">
              <div class="dark--text subtitle-1 font-weight-medium">
                {{ item.name }}
              </div>
            </nuxt-link>
          </div>
        </template>

        <template #[`item.group`]="{ item }">
          <group-chip :group="item.group" />
        </template>

        <template #[`item.ramadan_programs_count`]="{ item }">
          <span class="text-h5 gray-700--text font-weight-black">
            {{ item.ramadan_programs_count }}
          </span>
        </template>

        <template #[`item.ramadan_programs_avg_mark`]="{ item }">
          <span class="text-h5 primary--text font-weight-black">
            {{ item.ramadan_programs_avg_mark | percent(0, 1) }}
          </span>
        </template>

        <template #[`item.ramadan_programs_sum_new_pages`]="{ item }">
          <span class="text-h5 success--text font-weight-black">
            {{ item.ramadan_programs_sum_new_pages | rounded }}
          </span>
        </template>

        <template #[`item.ramadan_programs_sum_tikrar_pages`]="{ item }">
          <span class="text-h5 gray-700--text font-weight-black">
            {{ item.ramadan_programs_sum_tikrar_pages | rounded }}
          </span>
        </template>

        <template #[`item.ramadan_programs_sum_tahlil`]="{ item }">
          <span class="text-h5 gray-700--text font-weight-black">
            {{ item.ramadan_programs_sum_tahlil | rounded }}
          </span>
        </template>

        <template #[`item.ramadan_programs_sum_e_siam`]="{ item }">
          <span
            class="text-h5 font-weight-black"
            :class="{
              'success--text': !item.ramadan_programs_sum_e_siam,
              'error--text': item.ramadan_programs_sum_e_siam
            }"
          >
            <template v-if="!item.ramadan_programs_sum_e_siam"> كامل</template>
            <template v-else>
              {{ item.ramadan_programs_sum_e_siam | rounded }}

              <span class="body-1">سا</span>
            </template>
          </span>
        </template>

        <template #[`item.ramadan_programs_sum_tilaweh`]="{ item }">
          <span class="text-h5 gray-700--text font-weight-black">
            {{ item.ramadan_programs_sum_tilaweh | rounded }}
          </span>
        </template>

        <template #[`item.ramadan_programs_sum_tilaweh_m`]="{ item }">
          <span class="text-h5 gray-700--text font-weight-black">
            {{ item.ramadan_programs_sum_tilaweh_m | rounded }}
          </span>
        </template>

        <template #[`item.actions`]="{ item }">
          <c-action-menu>
            <v-list-item nuxt :to="`repeats/student/${item.id}`">
              <v-list-item-icon>
                <v-icon color="primary">mdi-text-box-outline</v-icon>
              </v-list-item-icon>
              <v-list-item-title>عرض التفاصيل</v-list-item-title>
            </v-list-item>
          </c-action-menu>
        </template>
      </v-data-table>
    </v-card-text>
  </v-card>
</template>

<script>
import dayjs from 'dayjs'
import { createHelpers } from 'vuex-map-fields'
import { watchSelectedGroup } from '~/mixins/index'

// two way binding for vuex data
const { mapFields: mapRamadan } = createHelpers({
  getterType: 'ramadan/getField',
  mutationType: 'ramadan/updateField'
})

export default {
  mixins: [watchSelectedGroup],

  data: () => ({
    loading: false,

    dateItems: ['تراكمي', 'اليوم', 'الأمس', 'تخصيص'],

    selectedDate: 'تراكمي'
  }),

  async fetch() {
    this.loading = true

    await this.$store.dispatch('ramadan/list')

    this.loading = false
  },

  head() {
    return {
      title: 'انتاج رمضان'
    }
  },

  computed: {
    ...mapRamadan(['programs', 'headers', 'filter.search', 'filter.dates']),

    filteredPrograms() {
      return this.$store.getters['ramadan/filteredPrograms']
    }
  },

  watch: {
    selectedDate: {
      handler(value) {
        switch (value) {
          case 'تراكمي':
            const startOfYear = dayjs().startOf('year').format('YYYY-MM-DD')
            const endOfYear = dayjs().endOf('year').format('YYYY-MM-DD')

            this.dates = [startOfYear, endOfYear]
            break

          case 'اليوم':
            const today = dayjs().format('YYYY-MM-DD')

            this.dates = [today, today]
            break

          case 'الأمس':
            const yesterday = dayjs().subtract(1, 'day').format('YYYY-MM-DD')

            this.dates = [yesterday, yesterday]
            break

          default:
            break
        }
      },
      immediate: true
    },

    dates() {
      this.$fetch()
    }
  }
}
</script>

<style></style>
