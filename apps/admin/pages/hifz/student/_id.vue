<template>
  <v-card>
    <v-card-title class="lighten py-4">
      <v-icon class="me-4 text-h1" color="primary">
        mdi-book-open-page-variant-outline
      </v-icon>
      <div class="text-h4 font-weight-bold">
        تفاصيل انتاج الحفظ لـ {{ student.name }}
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
        :items="studentList"
        :headers="studentHeaders"
        :loading="loading"
        show-select
      >
        <template #[`item.date`]="{ item }">
          <c-chip color="dark" small>
            {{ item.date }}
          </c-chip>
        </template>

        <template #[`item.new_pages`]="{ item }">
          <span class="text-h5 success--text font-weight-black">
            {{ item.new_pages }}
          </span>
        </template>

        <template #[`item.old_pages`]="{ item }">
          <span class="text-h5 gray-700--text font-weight-black">
            {{ item.old_pages }}
          </span>
        </template>

        <template #[`item.rabt_pages`]="{ item }">
          <span class="text-h5 gray-700--text font-weight-black">
            {{ item.rabt_pages }}
          </span>
        </template>

        <template #[`item.onlines`]="{ item }">
          <span class="text-h5 gray-700--text font-weight-black">
            {{ item.rabt_pages }}
          </span>
        </template>

        <template #[`item.points`]="{ item }">
          <span class="text-h4 primary--text font-weight-black">
            {{ item.points }}
          </span>
        </template>

        <template #[`item.details`]="{ item }">
          <span class="subtitle-1 gray-600--text">
            {{ item.details }}
          </span>
        </template>

        <template #[`item.actions`]="{ item }">
          <client-only>
            <c-action-menu
              is-edit
              is-delete
              @edit="openHifzDetailsDialog(item)"
              @delete="openDeleteDialog(item)"
            >
            </c-action-menu>
          </client-only>
        </template>
      </v-data-table>
    </v-card-text>

    <delete-dialog
      v-model="deleteDialog"
      item="الانتاج"
      :loading="deleteLoading"
      @delete="deleteHifz"
    ></delete-dialog>

    <hifz-details-dialog
      v-if="hifzDetailsDialog"
      v-model="hifzDetailsDialog"
      @update="$fetch"
    >
    </hifz-details-dialog>
  </v-card>
</template>

<script>
import { createHelpers } from 'vuex-map-fields'
import HifzDetailsDialog from '~/components/dialogs/HifzDetailsDialog.vue'

// two way binding for vuex data
const { mapFields: mapHifz } = createHelpers({
  getterType: 'hifz/getField',
  mutationType: 'hifz/updateField'
})

export default {
  components: { HifzDetailsDialog },

  data: () => ({
    loading: false,
    deleteLoading: false,

    student: {},

    hifzDetailsDialog: false,

    selected: [],
    deleteDialog: false,

    activeHifzDetails: undefined
  }),

  async fetch() {
    this.loading = true

    const studentId = this.$route.params.id

    this.student = await this.$store.dispatch('student/get', studentId)
    await this.$store.dispatch('hifz/studentList', studentId)
    this.loading = false
  },

  head() {
    return {
      title: 'تفاصيل انتاج الحفظ'
    }
  },

  computed: {
    ...mapHifz(['studentList', 'studentHeaders', 'hifzDetails'])
  },

  methods: {
    openHifzDetailsDialog(item) {
      this.hifzDetails = { ...item }
      this.hifzDetailsDialog = true
    },

    openDeleteDialog(item) {
      this.activeHifzDetails = item
      this.deleteDialog = true
    },

    async deleteHifz() {
      let ids

      if (this.selected.length > 0) ids = this.selected.map((item) => item.id)
      else ids = [this.activeHifzDetails.id]

      this.deleteLoading = true

      await this.$store.dispatch('hifz/delete', ids)

      this.deleteLoading = false
      this.deleteDialog = false

      this.selected = []

      this.$fetch()
    }
  }
}
</script>

<style></style>
