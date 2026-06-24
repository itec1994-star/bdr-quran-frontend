<template>
  <div>
    <v-card class="mb-6">
      <v-card-title class="lighten py-4">
        <v-icon class="me-4 text-h1" color="primary">
          mdi-file-sync-outline
        </v-icon>

        <div class="text-h4 flex-grow-1 font-weight-bold">برامج العبادة</div>

        <c-btn-icon class="me-2" @click="toggleFullScreen">
          <v-icon color="primary">
            <template v-if="isFullScreen"> mdi-arrow-collapse-all </template>

            <template v-else> mdi-arrow-expand-all </template>
          </v-icon>
        </c-btn-icon>

        <c-btn-icon @click="exportPDF">
          <v-icon color="primary"> mdi-printer-outline </v-icon>
        </c-btn-icon>
      </v-card-title>

      <v-card-text class="pt-6">
        <v-row class="mb-0">
          <v-col cols="12" md="3" class="search-column">
            <c-search-field v-model="search"></c-search-field>
          </v-col>

          <v-col cols="12" md="6">
            <v-row>
              <v-col lg="6">
                <v-select v-model="week" hide-details filled :items="weeks" />
              </v-col>

              <v-col v-if="!~week" lg="6">
                <c-date-picker v-model="dates" range />
              </v-col>
            </v-row>
          </v-col>

          <v-col
            cols="12"
            md="3"
            class="actions-column d-flex align-end justify-end"
          >
            <v-menu offset-y right :close-on-content-click="false">
              <template #activator="{ on, attrs }">
                <c-btn-icon
                  v-bind="attrs"
                  color="gray-800"
                  class="print-none me-2"
                  v-on="on"
                >
                  <v-icon> mdi-view-column-outline </v-icon>
                </c-btn-icon>
              </template>

              <v-list min-width="150" dense class="mh-350px overflow-auto">
                <v-subheader class="body-2 font-weight-medium"
                  >تخصيص الأعمدة</v-subheader
                >

                <v-list-item-group multiple>
                  <v-list-item
                    v-for="item in headers"
                    :key="item.value"
                    :value="item.value"
                    color="primary"
                    @click="updateColumnVisibility(item.value)"
                  >
                    <v-list-item-action>
                      <v-checkbox
                        :ripple="false"
                        :input-value="item.align !== ' d-none'"
                        color="primary"
                      />
                    </v-list-item-action>
                    <v-list-item-content>
                      <v-list-item-title>{{ item.text }}</v-list-item-title>
                    </v-list-item-content>
                  </v-list-item>
                </v-list-item-group>
              </v-list>
            </v-menu>

            <client-only>
              <copy-column-btn
                with-name
                icon-only
                :datatable="$refs.datatable"
              />
            </client-only>
          </v-col>
        </v-row>

        <v-data-table
          ref="datatable"
          :items="studentsWithPrograms"
          :headers="headers"
          :items-per-page="-1"
          :loading="loading"
        >
          <template #[`item.name`]="{ item }">
            <div class="d-flex align-center my-3">
              <c-avatar
                :image-url="`${$config.baseURL}${item.image}` || undefined"
                icon="mdi-account-outline"
                class="me-4"
              ></c-avatar>

              <nuxt-link :to="`program/student/${item.id}`">
                <div class="dark--text subtitle-1 font-weight-medium">
                  {{ item.name }}
                </div>
              </nuxt-link>
            </div>
          </template>

          <template #[`item.group`]="{ item }">
            <group-chip :group="item.group" />
          </template>

          <template #[`item.programs_result.programs_count`]="{ item }">
            <span
              class="text-h5 font-weight-black"
              :class="countColorClass(item)"
            >
              {{ item.programs_result?.programs_count || 0 }}
              <small class="font-weight-medium subtitle-2">
                / {{ expectedCount }}</small
              >
            </span>
          </template>

          <template #[`item.programs_result.points`]="{ item }">
            <span
              class="text-h4 font-weight-black"
              :class="markColorClass(item)"
            >
              {{ item.programs_result.points | percent(0, 1) }}
            </span>
          </template>

          <template #[`item.programs_result.faraed`]="{ item }">
            <span
              class="text-h5 font-weight-black"
              :class="{ 'error--text': missingFaraed(item) }"
            >
              {{ item.programs_result?.faraed || 0 | number('0,0') }}
              <small class="font-weight-medium subtitle-2">
                / {{ item.programs_result?.programs_count * 5 }}</small
              >
            </span>
          </template>

          <template #[`item.programs_result.sunan`]="{ item }">
            <span class="text-h5 font-weight-bold">
              {{ item.programs_result?.sunan || 0 | number('0,0') }}
              <small class="font-weight-medium subtitle-2">
                / {{ item.programs_result?.programs_count * 18 }}</small
              >
            </span>
          </template>

          <template #[`item.programs_result.tahajud`]="{ item }">
            <misc-time-to-text
              :time="item.programs_result?.tahajud"
              class="font-weight-bold"
              no-color
            />

            <div
              v-if="item.programs_result?.tahajud_count"
              class="gray-700--text"
            >
              {{ item.programs_result?.tahajud_count }} يوم
            </div>
          </template>

          <template #[`item.programs_result.duha`]="{ item }">
            <span class="text-h5 font-weight-bold">
              {{ item.programs_result?.duha || 0 | number('0,0') }}
            </span>
          </template>

          <template #[`item.programs_result.awabeen`]="{ item }">
            <span class="text-h5 font-weight-bold">
              {{ item.programs_result?.awabeen || 0 | number('0,0') }}
            </span>
          </template>

          <template #[`item.programs_result.witr`]="{ item }">
            <span class="text-h5 font-weight-bold">
              {{ item.programs_result?.witr || 0 | number('0,0') }}
            </span>
          </template>

          <template #[`item.programs_result.qiam`]="{ item }">
            <misc-time-to-text
              :time="item.programs_result?.qiam"
              class="font-weight-bold"
              no-color
            />

            <div v-if="item.programs_result?.qiam_count" class="gray-700--text">
              {{ item.programs_result?.qiam_count }} يوم
            </div>
          </template>

          <template #[`item.programs_result.mokoth_count`]="{ item }">
            <span class="text-h5 font-weight-bold">
              {{ item.programs_result?.mokoth_count || 0 }}
            </span>
          </template>

          <template #[`item.programs_result.bakarah`]="{ item }">
            <span class="text-h5 font-weight-bold">
              {{ item.programs_result?.bakarah || 0 }}
            </span>
          </template>

          <template #[`item.programs_result.anaam`]="{ item }">
            <span class="text-h5 font-weight-bold">
              {{ item.programs_result?.anaam || 0 }}
            </span>
          </template>

          <template #[`item.programs_result.siam`]="{ item }">
            <span class="text-h5 font-weight-bold">
              {{ item.programs_result?.siam || 0 }}
            </span>
          </template>

          <template #[`item.programs_result.awrad`]="{ item }">
            <misc-time-to-text
              :time="item.programs_result?.awrad"
              class="font-weight-bold"
              no-color
            />

            <div
              v-if="item.programs_result?.awrad_count"
              class="gray-700--text"
            >
              {{ item.programs_result?.awrad_count }} يوم
            </div>
          </template>

          <template #[`item.programs_result.hifz`]="{ item }">
            <misc-time-to-text
              :time="item.programs_result?.hifz"
              class="font-weight-bold"
              no-color
            />

            <div v-if="item.programs_result?.hifz_count" class="gray-700--text">
              {{ item.programs_result?.hifz_count }} يوم
            </div>
          </template>

          <template #[`item.programs_result.lost_time`]="{ item }">
            <misc-time-to-text
              :time="item.programs_result?.lost_time"
              class="font-weight-bold"
              :class="item.programs_result?.lost_time ? 'error--text' : ''"
              no-color
            />
          </template>

          <template #[`item.programs_result.mokoth_duha`]="{ item }">
            <span class="text-h5 font-weight-bold">
              {{ item.programs_result?.mokoth_duha || 0 | number('0,0') }}
            </span>
          </template>

          <template #[`item.actions`]="{ item }">
            <c-action-menu>
              <v-list-item nuxt :to="`program/student/${item.id}`">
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

    <v-card class="mb-6">
      <v-card-title class="lighten py-4">
        <v-icon class="me-4 text-h1" color="error">
          mdi-file-sync-outline
        </v-icon>

        <div class="text-h4 flex-grow-1 font-weight-bold">لم يقدم برنامجه</div>
      </v-card-title>

      <v-card-text class="pt-6">
        <v-chip-group column>
          <c-chip
            v-for="student in studentsWithNoPrograms"
            :key="student.name"
            color="error"
            :x-small="false"
            small
          >
            {{ student.name }}
          </c-chip>
        </v-chip-group>
      </v-card-text>
    </v-card>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { createHelpers } from 'vuex-map-fields'
import { watchSelectedGroup, fullScreen } from '~/mixins/index'

// two way binding for vuex data
const { mapFields: mapProgram } = createHelpers({
  getterType: 'program/getField',
  mutationType: 'program/updateField'
})

export default {
  mixins: [watchSelectedGroup, fullScreen],

  data: () => ({
    loading: false,

    weeks: [
      { value: 0, text: 'الاسبوع الحالي' },
      { value: 1, text: 'الاسبوع السابق' },
      { value: 2, text: 'الاسبوع قبل السابق' },
      { value: -1, text: 'تخصيص' }
    ]
  }),

  async fetch() {
    this.loading = true

    await this.$store.dispatch('program/list')

    this.loading = false
  },

  head() {
    return {
      title: 'برنامج العبادة'
    }
  },

  computed: {
    ...mapProgram([
      'programs',
      'headers',
      'filters.search',
      'filters.week',
      'filters.dates'
    ]),

    ...mapGetters('program', [
      'expectedCount',
      'studentsWithPrograms',
      'studentsWithNoPrograms'
    ])
  },

  methods: {
    missingFaraed(program) {
      return (
        program.programs_result?.faraed <
        program.programs_result?.programs_count * 5
      )
    },

    markColorClass(program) {
      const mark = program.programs_result?.points

      return mark >= 80
        ? 'success--text'
        : mark >= 60
        ? 'warning--text'
        : 'error--text'
    },

    countColorClass(program) {
      const percentage =
        program.programs_result?.programs_count / this.expectedCount
      return percentage >= 0.8
        ? 'success--text'
        : percentage >= 0.6
        ? 'warning--text'
        : 'error--text'
    },

    updateColumnVisibility(column) {
      this.$store.commit('program/UPDATE_COLUMN_VISIBILITY', column)
    },

    exportPDF() {
      window.print()
    }
  },

  watch: {
    week(value) {
      if (!~value) return

      this.$fetch()
    },

    dates() {
      this.$fetch()
    }
  }
}
</script>

<style>
.v-data-table .text-sticky-column {
  position: sticky;
  right: 0;
  z-index: 2;
  background-color: white;
}

@media print {
  header,
  .v-card__title,
  table td:last-child,
  table th:last-child,
  .actions-column,
  .search-column,
  .v-data-footer,
  .print-none {
    display: none !important;
  }

  .container {
    padding: 0 !important;
  }

  .v-main {
    padding: 0 !important;
  }

  .theme--light.v-application {
    background-color: white !important;
  }
}
</style>
