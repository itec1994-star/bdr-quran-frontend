<template>
  <div>
    <div class="d-flex align-center mb-4">
      <div class="text-h5 font-weight-bold me-4">البرامج الديناميكية</div>
      <v-spacer />
      <v-btn color="primary" depressed nuxt to="/dynamic-programs/builder">
        إنشاء برنامج
      </v-btn>
    </div>
    <v-card>
      <v-progress-linear v-if="loading" indeterminate color="primary" />
      <v-data-table
        :headers="headers"
        :items="items"
        item-key="id"
        :loading="loading"
        class="elevation-0"
      >
        <template #item.fields_count="{ item }">
          {{ item.fields ? item.fields.length : 0 }}
        </template>
        <template #item.actions="{ item }">
          <div class="d-flex">
            <v-btn
              icon
              small
              color="primary"
              :to="`/dynamic-programs/builder?id=${item.id}`"
            >
              <v-icon>mdi-pencil</v-icon>
            </v-btn>
            <v-btn
              icon
              small
              color="success"
              :to="`/dynamic-programs/assign?id=${item.id}`"
            >
              <v-icon>mdi-account-group</v-icon>
            </v-btn>
            <v-btn icon small color="error" @click="remove(item.id)">
              <v-icon>mdi-delete</v-icon>
            </v-btn>
          </div>
        </template>
      </v-data-table>
    </v-card>
  </div>
</template>
<script>
import { createHelpers } from 'vuex-map-fields'

const { mapFields: mapDynamic } = createHelpers({
  getterType: 'dynamic-program/getField',
  mutationType: 'dynamic-program/updateField'
})

export default {
  data: () => ({
    loading: false
  }),
  async fetch() {
    this.loading = true
    await this.$store.dispatch('dynamic-program/list')
    this.loading = false
  },
  computed: {
    ...mapDynamic(['list', 'headers']),
    items() {
      return this.list || []
    }
  },
  methods: {
    async remove(id) {
      await this.$store.dispatch('dynamic-program/delete', id)
      this.$fetch()
    }
  }
}
</script>
<style></style>
