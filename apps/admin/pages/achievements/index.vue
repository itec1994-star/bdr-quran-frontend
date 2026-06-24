<template>
  <v-card>
    <v-card-title class="lighten py-4">
      <v-icon class="me-4 text-h1" color="primary"> mdi-medal-outline </v-icon>
      <div class="text-h4 font-weight-bold">قائمة الانجازات</div>

      <v-spacer />

      <create-btn :light="false" @click="openAchievementDialog">
        انجاز جديد
      </create-btn>
    </v-card-title>

    <v-card-text class="pt-6">
      <v-data-table :items="achievements" :headers="headers" :loading="loading">
        <template #[`item.name`]="{ item }">
          <button @click="openAchievementDialog(item)">
            <div class="dark--text subtitle-1 font-weight-medium">
              {{ item.name }}
            </div>
          </button>
        </template>

        <template #[`item.type`]="{ item }">
          <c-chip :light="false" :color="item.type">{{ item.type }}</c-chip>
        </template>

        <template #[`item.actions`]="{ item }">
          <c-action-menu
            is-edit
            is-delete
            @edit="openAchievementDialog(item)"
            @delete="openDeleteDialog(item)"
          >
          </c-action-menu>
        </template>
      </v-data-table>
    </v-card-text>

    <achievement-dialog
      v-if="achievementDialog"
      v-model="achievementDialog"
    ></achievement-dialog>

    <delete-dialog
      v-model="deleteDialog"
      item="الانجاز"
      :loading="deleteLoading"
      @delete="deleteAchievement"
    ></delete-dialog>
  </v-card>
</template>

<script>
import { createHelpers } from 'vuex-map-fields'

// two way binding for vuex data
const { mapFields: mapAchievement } = createHelpers({
  getterType: 'achievement/getField',
  mutationType: 'achievement/updateField'
})

export default {
  validate({ $config }) {
    return $config.enableAchievements
  },

  data: () => ({
    loading: false,
    achievementDialog: false,

    deleteDialog: false,
    deleteLoading: false,
    achievementToDelete: null
  }),

  async fetch() {
    this.loading = true
    await this.$store.dispatch('achievement/list')
    this.loading = false
  },

  head() {
    return {
      title: 'قائمة الانجازات'
    }
  },

  computed: {
    ...mapAchievement(['achievements', 'headers', 'achievement'])
  },

  methods: {
    openAchievementDialog(achievement) {
      if (achievement) this.achievement = achievement

      this.achievementDialog = true
    },

    openDeleteDialog(achievement) {
      this.deleteDialog = true
      this.achievementToDelete = achievement
    },

    deleteAchievement() {
      this.deleteLoading = true

      this.$store.dispatch('achievement/delete', this.achievementToDelete.id)

      this.deleteLoading = false
      this.deleteDialog = false
    }
  }
}
</script>

<style></style>
