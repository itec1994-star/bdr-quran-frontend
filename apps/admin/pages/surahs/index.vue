<template>
  <v-card>
    <v-card-title class="lighten py-4">
      <v-icon class="me-4 text-h1" color="primary">
        mdi-book-open-outline
      </v-icon>
      <div class="text-h4 font-weight-bold">قائمة السور</div>
    </v-card-title>

    <v-card-text class="pt-6">
      <v-data-table :items="surahs" :headers="headers" :loading="loading">
        <template #[`item.name`]="{ item }">
          <div class="dark--text subtitle-1 font-weight-medium">
            {{ item.name }}
          </div>
        </template>

        <template #[`item.pages`]="{ item }">
          <span class="text-h6 gray-600--text font-weight-black">
            {{ item.pages }}
          </span>
        </template>
      </v-data-table>
    </v-card-text>
  </v-card>
</template>

<script>
import { createHelpers } from 'vuex-map-fields'

// two way binding for vuex data
const { mapFields: mapSurah } = createHelpers({
  getterType: 'surah/getField',
  mutationType: 'surah/updateField'
})

export default {
  data: () => ({
    loading: false
  }),

  async fetch() {
    this.loading = true
    await this.$store.dispatch('surah/list')
    this.loading = false
  },

  head() {
    return {
      title: 'السور'
    }
  },

  computed: {
    ...mapSurah(['surahs', 'headers'])
  }
}
</script>

<style>
</style>