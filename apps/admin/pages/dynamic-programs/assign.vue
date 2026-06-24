<template>
  <div>
    <div class="d-flex align-center mb-4">
      <div class="text-h5 font-weight-bold me-4">تعيين البرنامج للمجموعات</div>
      <v-spacer />
      <v-btn :disabled="saving" color="primary" depressed @click="save">
        حفظ
      </v-btn>
    </div>
    <v-card class="pa-4">
      <div class="mb-4">
        <div class="subtitle-1 mb-2">البرنامج</div>
        <v-autocomplete
          v-model="programId"
          :items="programItems"
          item-text="name"
          item-value="id"
          filled
          hide-details
          placeholder="اختر البرنامج"
          @change="loadAssignments"
        />
      </div>
      <v-divider class="my-4" />
      <div class="mb-2 subtitle-1">المجموعات</div>
      <v-autocomplete
        v-model="groupIds"
        :items="filteredGroups"
        item-text="text"
        item-value="value"
        multiple
        chips
        filled
        hide-details
        placeholder="اختر المجموعات"
      />
      <div class="mt-4">
        <v-alert v-if="saving" type="info" dense outlined>
          جاري الحفظ...
        </v-alert>
      </div>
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
    loading: false,
    saving: false
  }),
  async fetch() {
    await this.$store.dispatch('dynamic-program/list')
    const id = this.$route.query.id
    if (id) {
      this.programId = Number(id)
      await this.loadAssignments()
    }
  },
  computed: {
    ...mapDynamic(['list', 'assignments']),
    filteredGroups() {
      return this.$store.getters['group/filteredGroups']
    },
    programItems() {
      return this.list || []
    },
    programId: {
      get() {
        return this.assignments.programId
      },
      set(v) {
        this.$store.commit('dynamic-program/SET_ASSIGNMENTS', {
          ...this.assignments,
          programId: v
        })
      }
    },
    groupIds: {
      get() {
        return this.assignments.groupIds
      },
      set(v) {
        this.$store.commit('dynamic-program/SET_ASSIGNMENTS', {
          ...this.assignments,
          groupIds: v
        })
      }
    }
  },
  methods: {
    async loadAssignments() {
      if (!this.programId) return
      await this.$store.dispatch(
        'dynamic-program/listAssignments',
        this.programId
      )
    },
    async save() {
      if (!this.programId) return
      this.saving = true
      try {
        const ok = await this.$store.dispatch('dynamic-program/assignGroups', {
          programId: this.programId,
          groupIds: this.groupIds
        })
        if (ok) {
          await this.loadAssignments()
        }
      } finally {
        this.saving = false
      }
    }
  }
}
</script>
<style></style>
