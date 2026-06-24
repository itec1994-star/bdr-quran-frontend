<template>
  <div>
    <div class="d-flex align-center mb-4">
      <div class="text-h5 font-weight-bold me-4">احصائيات وترتيب البرنامج</div>
      <v-spacer />
      <v-autocomplete
        v-model="programId"
        :items="programItems"
        item-text="name"
        item-value="id"
        dense
        filled
        hide-details
        placeholder="اختر البرنامج"
      />
    </div>
    <v-card>
      <v-progress-linear v-if="loading" indeterminate color="primary" />
      <v-data-table
        :headers="headers"
        :items="items"
        item-key="id"
        :loading="loading"
        class="elevation-0"
        ref="datatable"
      >
        <template #item.group="{ item }">
          <group-chip :group="item.group" />
        </template>
        <template #item.actions="{ item }">
          <v-btn icon @click="openDetails(item)">
            <v-icon>mdi-eye</v-icon>
          </v-btn>
        </template>
        <template #top>
          <v-toolbar flat>
            <client-only>
              <copy-column-btn
                v-if="$refs.datatable"
                :datatable="$refs.datatable"
              />
            </client-only>
            <v-spacer />
          </v-toolbar>
        </template>
      </v-data-table>
    </v-card>
    <dynamic-program-submissions-dialog
      v-model="dialog"
      :program-id="programId"
      :student-id="activeStudentId"
      :program="selectedProgram"
    />
  </div>
</template>
<script>
import DynamicProgramSubmissionsDialog from '~/components/dialogs/DynamicProgramSubmissionsDialog.vue'
export default {
  components: { DynamicProgramSubmissionsDialog },
  data: () => ({
    loading: false,
    programId: null,
    items: [],
    headers: [
      { value: 'sort_num', text: 'الترتيب', width: '80px' },
      { value: 'name', text: 'الاسم', copyable: true },
      { value: 'group', text: 'المجموعة' },
      { value: 'total_gems', text: 'اجمالي الجواهر', width: '140px', copyable: true },
      { value: 'submissions_count', text: 'عدد السجلات', width: '140px' },
      { value: 'actions', text: '', sortable: false, width: '40px' }
    ],
    dialog: false,
    activeStudentId: null
  }),
  async fetch() {
    await this.$store.dispatch('dynamic-program/list')
  },
  computed: {
    programItems() {
      return this.$store.state['dynamic-program'].list || []
    },
    selectedProgram() {
      return this.programItems.find((p) => p.id === this.programId) || null
    },
    selectedGroup() {
      return this.$store.state.group?.selectedGroup
    }
  },
  watch: {
    programId() {
      this.load()
    },
    selectedGroup() {
      this.load()
    }
  },
  methods: {
    async load() {
      if (!this.programId) return
      this.loading = true
      const res = await this.$store.dispatch('dynamic-program/stats', {
        programId: this.programId,
        group: this.selectedGroup
      })
      this.items = res || []
      this.loading = false
    },
    openDetails(item) {
      this.activeStudentId = item.id
      this.dialog = true
    }
  }
}
</script>
<style></style>
