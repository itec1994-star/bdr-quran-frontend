<template>
  <v-card>
    <v-card-title class="lighten py-4">
      <v-icon class="me-4 text-h1" color="primary">
        mdi-file-sync-outline
      </v-icon>
      <div class="text-h4 font-weight-bold">انتاج التكرار</div>
    </v-card-title>

    <v-card-text class="pt-6">
      <v-row class="mb-0">
        <v-col cols="12" lg="4">
          <c-search-field v-model="search"></c-search-field>
        </v-col>

        <v-col cols="12" md="8" class="d-flex align-end justify-end">
          <client-only>
            <v-menu
              bottom
              right
              nudge-bottom="40"
              :close-on-content-click="false"
            >
              <template #activator="{ on }">
                <c-btn small light color="primary" v-on="on" class="me-2">
                  <v-icon left> mdi-filter </v-icon>

                  فلتر
                </c-btn>
              </template>

              <v-card min-width="350">
                <v-card-text>
                  <div class="title mb-1">التاريخ</div>

                  <c-date-picker v-model="dates" range />

                  <c-divider dashed class="my-4" />

                  <v-switch
                    v-model="returnPagesCount"
                    color="primary"
                    class="mt-0"
                    inset
                  >
                    <template #label>
                      <div class="font-weight-bold text-start">
                        عرض الألوان بالصحفات
                      </div>
                    </template>
                  </v-switch>
                </v-card-text>
              </v-card>
            </v-menu>

            <copy-column-btn :headers="headers" :datatable="$refs.datatable" />
          </client-only>
        </v-col>
      </v-row>
      <v-data-table
        ref="datatable"
        :items="filteredRepeats"
        :headers="filteredHeaders"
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

            <nuxt-link :to="`repeats/student/${item.id}`">
              <div class="dark--text subtitle-1 font-weight-medium">
                {{ item.name }}
              </div>
            </nuxt-link>
          </div>
        </template>

        <template #[`item.group`]="{ item }">
          <group-chip :group="item.group" />
        </template>

        <template #[`item.repeats`]="{ item }">
          <span class="text-h5 gray-700--text font-weight-black">
            {{ item.repeats }}
          </span>
        </template>

        <template #[`item.seventh`]="{ item }">
          <span class="text-h5 gray-700--text font-weight-black">
            {{ item.seventh }}
          </span>
        </template>

        <template #[`item.total_repeats`]="{ item }">
          <span class="text-h5 gray-700--text font-weight-black">
            {{ item.total_repeats }}
          </span>
        </template>

        <template #[`item.online_count`]="{ item }">
          <span class="text-h5 gray-700--text font-weight-black">
            {{ item.online_count }}
          </span>
        </template>

        <template #[`item.repeat_cards.success`]="{ item }">
          <div class="d-flex align-center">
            <v-badge dot color="success" inline></v-badge>
            <span class="text-h5 success--text font-weight-black">
              {{ item.repeat_cards.success }}
            </span>
          </div>
        </template>

        <template #[`item.repeat_cards.warning`]="{ item }">
          <div class="d-flex align-center">
            <v-badge dot color="warning" inline></v-badge>
            <span class="text-h5 warning--text font-weight-black">
              {{ item.repeat_cards.warning }}
            </span>
          </div>
        </template>

        <template #[`item.repeat_cards.error`]="{ item }">
          <div class="d-flex align-center">
            <v-badge dot color="error" inline></v-badge>
            <span class="text-h5 error--text font-weight-black">
              {{ item.repeat_cards.error }}
            </span>
          </div>
        </template>

        <template #[`item.repeat_cards.black`]="{ item }">
          <div class="d-flex align-center">
            <v-badge dot color="grey darken-4" inline></v-badge>
            <span class="text-h5 gray--text text--darken-5 font-weight-black">
              {{ item.repeat_cards.black }}
            </span>
          </div>
        </template>

        <template #[`item.repeat_cards.gray`]="{ item }">
          <div class="d-flex align-center">
            <v-badge dot color="gray-500" inline></v-badge>
            <span class="text-h5 gray-500--text font-weight-black">
              {{ item.repeat_cards.gray }}
            </span>
          </div>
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
import { createHelpers } from 'vuex-map-fields'
import { watchSelectedGroup } from '~/mixins/index'

// two way binding for vuex data
const { mapFields: mapRepeat } = createHelpers({
  getterType: 'repeat/getField',
  mutationType: 'repeat/updateField'
})

export default {
  mixins: [watchSelectedGroup],

  data: () => ({
    loading: false
  }),

  async fetch() {
    this.loading = true
    await this.$store.dispatch('repeat/list')
    this.loading = false
  },

  head() {
    return {
      title: 'انتاج التكرار'
    }
  },

  computed: {
    ...mapRepeat([
      'repeat',
      'headers',
      'filter.search',
      'filter.dates',
      'filter.returnPagesCount'
    ]),

    filteredRepeats() {
      return this.$store.getters['repeat/filteredRepeats']
    },

    filteredHeaders() {
      return this.headers.filter(
        (header) =>
          this.$config.enableBlackRepeats || !header.isBlackRepeatFeature
      )
    },

    watchers() {
      return {
        dates: this.dates,
        returnPagesCount: this.returnPagesCount
      }
    }
  },

  watch: {
    watchers() {
      this.$fetch()
    }
  }
}
</script>

<style></style>
