<template>
  <v-card>
    <v-card-title class="lighten py-4">
      <v-icon class="me-4 text-h1" color="primary">
        mdi-book-open-page-variant-outline
      </v-icon>
      <div class="text-h4 font-weight-bold">انتاج الحفظ</div>
    </v-card-title>

    <v-card-text class="pt-6">
      <v-row class="mb-0">
        <v-col cols="12" md="4">
          <c-search-field v-model="search"></c-search-field>
        </v-col>

        <v-col cols="12" md="4">
          <c-date-picker v-model="dates" range />
        </v-col>

        <v-col cols="12" md="4" class="d-flex align-end justify-end">
          <client-only>
            <copy-column-btn :headers="headers" :datatable="$refs.datatable" />
          </client-only>
        </v-col>
      </v-row>
      <v-data-table
        ref="datatable"
        :items="filteredHifz"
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

            <nuxt-link :to="`hifz/student/${item.id}`">
              <div class="dark--text subtitle-1 font-weight-medium">
                {{ item.name }}
              </div>
            </nuxt-link>
          </div>
        </template>

        <template #[`item.group`]="{ item }">
          <group-chip :group="item.group" />
        </template>

        <template #[`item.hifz.new_pages`]="{ item }">
          <span
            v-if="item.hifz"
            class="text-h5 success--text font-weight-black"
          >
            {{ item.hifz.new_pages || 0 }}
          </span>
        </template>

        <template #[`item.hifz.old_pages`]="{ item }">
          <span
            v-if="item.hifz"
            class="text-h5 gray-700--text font-weight-black"
          >
            {{ item.hifz.old_pages || 0 }}
          </span>
        </template>

        <template #[`item.hifz.rabt_pages`]="{ item }">
          <span class="text-h5 gray-700--text font-weight-black">
            {{ item.hifz.rabt_pages }}
          </span>
        </template>

        <template #[`item.actions`]="{ item }">
          <c-action-menu>
            <v-list-item nuxt :to="`hifz/student/${item.id}`">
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
const { mapFields: mapHifz } = createHelpers({
  getterType: 'hifz/getField',
  mutationType: 'hifz/updateField'
})

export default {
  mixins: [watchSelectedGroup],

  data: () => ({
    loading: false
  }),

  async fetch() {
    this.loading = true
    await this.$store.dispatch('hifz/list')
    this.loading = false
  },

  head() {
    return {
      title: 'انتاج الحفظ'
    }
  },

  computed: {
    ...mapHifz([
      'hifz',
      'headers',
      'filter.search',
      'filter.group',
      'filter.dates'
    ]),

    filteredHifz() {
      return this.$store.getters['hifz/filteredHifz']
    }
  },

  watch: {
    dates() {
      this.$fetch()
    }
  }
}
</script>

<style></style>
