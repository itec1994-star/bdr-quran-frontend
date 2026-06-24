<template>
  <v-card>
    <v-card-title class="lighten py-4">
      <v-icon class="me-4 text-h1" color="primary">
        mdi-file-sync-outline
      </v-icon>
      <div class="text-h4 font-weight-bold">
        تفاصيل التكرار لـ {{ student.name }}
      </div>
    </v-card-title>

    <v-expand-transition>
      <v-card-text
        v-if="selected.length > 0"
        class="flex-between warning lighten-5 pt-6"
      >
        <div class="text-h6">
          تم اختيار
          <span class="text-h3 font-weight-black error--text">{{
            selected.length
          }}</span>
          عنصر
        </div>

        <c-btn color="error" @click="deleteDialog = true">حذف</c-btn>
      </v-card-text>
    </v-expand-transition>

    <v-card-text class="pt-6">
      <v-data-table
        v-model="selected"
        :items="studentRepeatRecords"
        :headers="studentHeaders"
        :loading="loading"
        show-select
      >
        <template #[`item.date`]="{ item }">
          <c-chip color="dark" small>
            {{ item.date }}
          </c-chip>
        </template>

        <template #[`item.actions`]="{ item }">
          <c-action-menu
            is-edit
            is-delete
            @edit="openRepeatDetailsDialog(item)"
            @delete="openDeleteDialog(item)"
          >
          </c-action-menu>
        </template>
      </v-data-table>
    </v-card-text>

    <delete-dialog
      v-model="deleteDialog"
      item="الانتاج"
      :loading="deleteLoading"
      @delete="deleteRepeat"
    ></delete-dialog>

    <repeat-details-dialog
      v-if="repeatRecordDialog"
      v-model="repeatRecordDialog"
      @update="$fetch"
    >
    </repeat-details-dialog>
  </v-card>
</template>

<script>
import { createHelpers } from 'vuex-map-fields'
import RepeatDetailsDialog from '~/components/dialogs/RepeatDetailsDialog.vue'

// two way binding for vuex data
const { mapFields: mapRepeat } = createHelpers({
  getterType: 'repeat/getField',
  mutationType: 'repeat/updateField'
})

export default {
  components: { RepeatDetailsDialog },

  data: () => ({
    loading: false,
    deleteLoading: false,

    student: {},

    repeatRecordDialog: false,

    selected: [],
    deleteDialog: false,

    activeRepeatDetails: undefined
  }),

  async fetch() {
    this.loading = true

    const studentId = this.$route.params.id

    this.student = await this.$store.dispatch('student/get', studentId)
    await this.$store.dispatch('repeat/studentRepeatRecords', studentId)
    this.loading = false
  },

  head() {
    return {
      title: 'تفاصيل التكرار'
    }
  },

  computed: {
    ...mapRepeat(['studentRepeatRecords', 'studentHeaders', 'repeatRecord'])
  },

  methods: {
    openRepeatDetailsDialog(item) {
      this.repeatRecord = { ...item }

      this.repeatRecordDialog = true
    },

    openDeleteDialog(item) {
      this.activeRepeatDetails = item
      this.deleteDialog = true
    },

    async deleteRepeat() {
      let ids

      if (this.selected.length > 0) ids = this.selected.map((item) => item.id)
      else ids = [this.activeRepeatDetails.id]

      this.deleteLoading = true

      await this.$store.dispatch('repeat/delete', ids)

      this.deleteLoading = false
      this.deleteDialog = false

      this.selected = []

      this.$fetch()
    }
  }
}
</script>

<style></style>
