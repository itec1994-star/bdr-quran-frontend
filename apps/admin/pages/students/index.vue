<template>
  <v-card>
    <v-card-title class="lighten py-4">
      <v-icon class="me-4 text-h1" color="primary">
        mdi-account-multiple-outline
      </v-icon>
      <div class="text-h4 font-weight-bold">قائمة الطلاب</div>

      <v-spacer />

      <create-btn :light="false" link="/students/create">
        طالب جديد
      </create-btn>
    </v-card-title>

    <v-card-text class="pt-6">
      <div class="flex-between">
        <c-search-field v-model="search" class="mw-350px"></c-search-field>

        <client-only>
          <copy-column-btn :headers="headers" :datatable="$refs.datatable" />
        </client-only>
      </div>
      <v-row class="mb-0">
        <v-col cols="12" md="4"> </v-col>
      </v-row>
      <v-data-table
        ref="datatable"
        :items="filteredStudent"
        :headers="filteredHeaders"
        :loading="loading"
      >
        <template #[`item.name`]="{ item }">
          <div class="d-flex align-center my-3">
            <c-avatar
              :image-url="`${$config.baseURL}${item.image}` || undefined"
              icon="mdi-account-outline"
              class="me-4"
            ></c-avatar>

            <nuxt-link :to="`students/${item.id}`">
              <div class="dark--text subtitle-1 font-weight-medium">
                {{ item.name }}
              </div>
            </nuxt-link>
          </div>
        </template>

        <template #[`item.group`]="{ item }">
          <group-chip :group="item.group" />
        </template>

        <template #[`item.idle`]="{ item }">
          <c-chip :color="item.idle ? 'error' : 'success'">
            {{ item.idle ? 'معطل' : 'مفعل' }}
          </c-chip>
        </template>

        <template #[`item.records_sum_points`]="{ item }">
          <div class="text-h4 success--text font-weight-black">
            {{ item.records_sum_points }}
          </div>
        </template>

        <template #[`item.achievements.bronze`]="{ item }">
          <v-badge inline color="bronze"></v-badge>

          <span class="text-h6 font-weight-medium">
            {{ item.achievements.bronze }}
          </span>
        </template>

        <template #[`item.achievements.silver`]="{ item }">
          <v-badge inline color="silver"></v-badge>

          <span class="text-h6 font-weight-medium">
            {{ item.achievements.silver }}
          </span>
        </template>

        <template #[`item.achievements.gold`]="{ item }">
          <v-badge inline color="gold"></v-badge>

          <span class="text-h6 font-weight-medium">
            {{ item.achievements.gold }}
          </span>
        </template>

        <template #[`item.achievements.platinum`]="{ item }">
          <v-badge inline color="platinum"></v-badge>

          <span class="text-h6 font-weight-medium">
            {{ item.achievements.platinum }}
          </span>
        </template>

        <template #[`item.actions`]="{ item }">
          <c-action-menu
            is-edit
            is-delete
            @edit="$router.push(`students/${item.id}`)"
            @delete="openDeleteDialog(item)"
          >
          </c-action-menu>
        </template>
      </v-data-table>
    </v-card-text>

    <delete-dialog
      v-model="deleteDialog"
      item="الطالب"
      :loading="deleteLoading"
      @delete="deleteStudent"
    ></delete-dialog>
  </v-card>
</template>

<script>
import { createHelpers } from 'vuex-map-fields'
import { watchSelectedGroup } from '~/mixins/index'

// two way binding for vuex data
const { mapFields: mapStudent } = createHelpers({
  getterType: 'student/getField',
  mutationType: 'student/updateField'
})

export default {
  mixins: [watchSelectedGroup],

  data: () => ({
    loading: false,

    groups: [
      { text: 'محمود', value: 'mahmoud' },
      { text: 'مطاع', value: 'motaa' },
      { text: 'عمر', value: 'omar' },
      { text: 'عاصم', value: 'aasem' },
      { text: 'ممدوح', value: 'mamdouh' },
      { text: 'خالد', value: 'khaled' },
      { text: 'عبادة', value: 'Obada' },
      { text: 'غير ذلك', value: 'other' }
    ],

    deleteDialog: false,
    deleteLoading: false,
    studentToDelete: null
  }),

  async fetch() {
    this.loading = true
    await this.$store.dispatch('student/list')
    this.loading = false
  },

  head() {
    return {
      title: 'الطلاب'
    }
  },

  computed: {
    ...mapStudent(['students', 'headers', 'filter.search', 'filter.group']),

    filteredStudent() {
      return this.$store.getters['student/filteredStudent']
    },

    filteredHeaders() {
      return this.headers.filter(
        (header) =>
          this.$config.enableAchievements || !header.isAchievementFeature
      )
    }
  },

  methods: {
    openDeleteDialog(student) {
      this.deleteDialog = true
      this.studentToDelete = student
    },

    async deleteStudent() {
      this.deleteLoading = true

      await this.$store.dispatch('student/delete', this.studentToDelete.id)

      this.deleteLoading = false
      this.deleteDialog = false

      this.$fetch()
    }
  }
}
</script>

<style></style>
