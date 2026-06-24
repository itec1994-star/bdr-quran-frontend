<template>
  <v-card>
    <v-card-title class="lighten py-4">
      <v-icon class="me-4 text-h1" color="primary">
        mdi-account-group-outline
      </v-icon>
      <div class="text-h4 font-weight-bold">قائمة المجموعات</div>

      <v-spacer />

      <create-btn :light="false" @click="openGroupDialog">
        مجموعة جديدة
      </create-btn>
    </v-card-title>

    <v-card-text class="pt-6">
      <v-data-table :items="groups" :headers="headers" :loading="loading">
        <template #[`item.slug`]="{ item }">
          <button @click="openGroupDialog(item)">
            <div
              class="dark--text subtitle-1 font-weight-medium primary--text:hover"
            >
              {{ item.slug }}
            </div>
          </button>
        </template>

        <template #[`item.name`]="{ item }">
          <button @click="openGroupDialog(item)">
            <div class="dark--text subtitle-1 primary--text:hover">
              {{ item.name }}
            </div>
          </button>
        </template>

        <template #[`item.actions`]="{ item }">
          <c-action-menu>
            <v-list-item @click="openGroupDialog(item)">
              <v-list-item-icon>
                <v-icon color="primary">mdi-pencil-outline</v-icon>
              </v-list-item-icon>
              <v-list-item-title>تعديل</v-list-item-title>
            </v-list-item>

            <v-list-item :disabled="deleteLoading" @click="confirmDelete(item)">
              <v-list-item-icon>
                <v-icon
                  color="error"
                  :class="deleteLoading && deletingGroupId === item.id ? 'mdi-spin' : ''"
                >
                  {{ deleteLoading && deletingGroupId === item.id ? 'mdi-loading' : 'mdi-delete-outline' }}
                </v-icon>
              </v-list-item-icon>
              <v-list-item-title>حذف</v-list-item-title>
            </v-list-item>
          </c-action-menu>
        </template>
      </v-data-table>
    </v-card-text>

    <group-dialog v-if="groupDialog" v-model="groupDialog"></group-dialog>
  </v-card>
</template>

<script>
import { createHelpers } from 'vuex-map-fields'
import GroupDialog from '~/components/dialogs/GroupDialog.vue'

// two way binding for vuex data
const { mapFields: mapGroup } = createHelpers({
  getterType: 'group/getField',
  mutationType: 'group/updateField'
})

export default {
  components: { GroupDialog },

  data: () => ({
    loading: false,
    groupDialog: false,
    deleteLoading: false,
    deletingGroupId: null
  }),

  async fetch() {
    this.loading = true
    await this.$store.dispatch('group/list')
    this.loading = false
  },

  head() {
    return {
      title: 'المجموعات'
    }
  },

  computed: {
    ...mapGroup(['groups', 'headers', 'group'])
  },

  methods: {
    openGroupDialog(group) {
      if (group) this.group = group

      this.groupDialog = true
    },

    async confirmDelete(group) {
      const message = `لحذف المجموعة \"${group.slug}\" اكتب الاسم ضمن الرابط (${group.name}) أو الاسم الظاهر بالكامل:`
      const confirmValue = window.prompt(message)

      if (!confirmValue) return

      try {
        this.deleteLoading = true
        this.deletingGroupId = group.id
        await this.$store.dispatch('group/delete', {
          id: group.id,
          confirm: confirmValue
        })
      } catch (err) {
        const msg =
          err?.response?.data?.message ||
          'تعذر حذف المجموعة. يرجى التأكد من عدم وجود طلاب أو مدرسين.'
        this.$store.commit('SHOW_ERROR_MESSAGE', msg)
      } finally {
        this.deletingGroupId = null
        this.deleteLoading = false
      }
    }
  }
}
</script>

<style></style>
