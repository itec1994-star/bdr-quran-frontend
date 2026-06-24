<template>
  <div>
    <v-row align="center" class="mb-2">
      <v-col cols="6" md="3" xl="2">
        <v-card outlined class="border-dashed border-success">
          <v-card-text class="d-flex align-center teal--text pa-2">
            <v-icon color="platinum" class="display-5"> </v-icon>
            <div class="d-flex flex-column ms-5">
              <div class="text-h2 font-weight-black">
                {{ studentStatistics.mark | percent(0, 1) }}
              </div>
              <div class="text-subtitle mt-n1">وسطي العلامة</div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="6" md="3" xl="2">
        <v-card class="border-dashed border-primary">
          <v-card-text class="d-flex align-center primary--text pa-2">
            <v-icon color="platinum" class="display-5"> </v-icon>
            <div class="d-flex flex-column ms-5">
              <div class="text-h2 font-weight-black">
                {{ studentStatistics.suhbah_hours | number('0.00') }}
              </div>
              <div class="text-subtitle mt-n1">ساعات صحبة</div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="6" md="3" xl="2">
        <v-card class="border-dashed border-info">
          <v-card-text class="d-flex align-center info--text pa-2">
            <v-icon color="platinum" class="display-5"> </v-icon>
            <div class="d-flex flex-column ms-5">
              <div class="text-h2 font-weight-black">
                {{ studentStatistics.tahlil | number('0,0') }}
              </div>
              <div class="text-subtitle mt-n1">تهليل</div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="6" md="3" xl="2">
        <v-card class="border-dashed border-error">
          <v-card-text class="d-flex align-center error--text pa-2">
            <v-icon color="platinum" class="display-5"> </v-icon>
            <div class="d-flex flex-column ms-5">
              <div class="text-h2 font-weight-black">
                {{ studentStatistics.tilaweh | number('0,0') }}
              </div>
              <div class="text-subtitle mt-n1">ختمة عادية</div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="6" md="3" xl="2">
        <v-card class="border-dashed border-warning">
          <v-card-text class="d-flex align-center warning--text pa-2">
            <v-icon color="platinum" class="display-5"> </v-icon>
            <div class="d-flex flex-column ms-5">
              <div class="text-h2 font-weight-black">
                {{ studentStatistics.tilaweh_m | number('0,0') }}
              </div>
              <div class="text-subtitle mt-n1">ختمة مجودة</div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="6" md="3" xl="2">
        <v-card class="border-dashed border-success">
          <v-card-text class="d-flex align-center success--text pa-2">
            <v-icon color="platinum" class="display-5"> </v-icon>
            <div class="d-flex flex-column ms-5">
              <div class="text-h2 font-weight-black">
                {{ studentStatistics.new_pages | number('0.00') }}
              </div>
              <div class="text-subtitle mt-n1">صفحة جديد</div>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-card>
      <v-card-title class="lighten py-4">
        <v-icon class="me-4 text-h1" color="primary">
          mdi-file-sync-outline
        </v-icon>
        <div class="text-h4 font-weight-bold">
          تفاصيل برنامج رمضان لـ {{ student.name }}
        </div>
      </v-card-title>

      <v-card-text class="pt-6">
        <v-data-table
          :items="studentPrograms"
          :headers="studentHeaders"
          :loading="loading"
        >
          <template #[`item.date`]="{ item }">
            <c-chip color="dark" small>
              {{ item.date }}
            </c-chip>
          </template>

          <template #[`item.program`]="{ item }">
            <div class="d-flex align-center">
              <v-badge dot :color="color(item.program.color)" inline></v-badge>

              <span
                class="text-h5 font-weight-black"
                :class="`${color(item.program.color)}--text`"
              >
                {{ item.program.mark | percent(0, 1) }}
              </span>
            </div>
          </template>

          <template #[`item.suhbah`]="{ item }">
            <div class="d-flex align-center">
              <v-badge dot :color="color(item.suhbah.color)" inline></v-badge>

              <span
                class="text-h5 font-weight-black"
                :class="`${color(item.suhbah.color)}--text`"
              >
                {{ item.suhbah.hours | number('0.00') }}

                <small class="font-weight-regular">ساعة</small>
              </span>
            </div>
          </template>

          <template #[`item.new`]="{ item }">
            <div class="d-flex align-center">
              <v-badge dot :color="color(item.new.color)" inline></v-badge>

              <span
                class="text-h5 font-weight-black"
                :class="`${color(item.new.color)}--text`"
              >
                {{ item.new.pages | number('0.00') }}

                <small class="font-weight-regular">صفحة</small>
              </span>
            </div>
          </template>

          <template #[`item.e_siam`]="{ item }">
            <div class="d-flex align-center">
              <v-badge dot :color="color(item.e_siam.color)" inline></v-badge>

              <span
                class="text-h6"
                :class="`${color(item.e_siam.color)}--text`"
              >
                <template v-if="!item.e_siam.hours">كامل</template>

                <template v-else-if="item.e_siam.hours">
                  {{ item.e_siam.hours }} ساعة
                </template>
              </span>
            </div>
          </template>

          <template #[`item.bir`]="{ item }">
            <div class="d-flex align-center">
              <v-badge dot :color="color(item.bir.color)" inline></v-badge>

              <span class="text-h6" :class="`${color(item.bir.color)}--text`">
                {{ item.bir.points }} موقف
              </span>
            </div>
          </template>

          <template #[`item.actions`]="{ item }">
            <c-btn-icon
              :href="`${$config.websiteUrl}/profile/${student.id}/ramadan/program/${item.id}`"
              target="_blank"
            >
              <v-icon>mdi-text-box-search-outline</v-icon>
            </c-btn-icon>
          </template>
        </v-data-table>
      </v-card-text>
    </v-card>
  </div>
</template>

<script>
import { createHelpers } from 'vuex-map-fields'

// two way binding for vuex data
const { mapFields: mapRamadan } = createHelpers({
  getterType: 'ramadan/getField',
  mutationType: 'ramadan/updateField'
})

export default {
  data: () => ({
    loading: false,
    deleteLoading: false,

    student: {}
  }),

  async fetch() {
    this.loading = true

    const studentId = this.$route.params.id

    this.student = await this.$store.dispatch('student/get', studentId)
    await this.$store.dispatch('ramadan/studentPrograms', studentId)
    this.loading = false
  },

  head() {
    return {
      title: 'تفاصيل التكرار'
    }
  },

  computed: {
    ...mapRamadan(['studentPrograms', 'studentStatistics', 'studentHeaders'])
  },

  methods: {
    color(color) {
      return color === 'red'
        ? 'error'
        : color === 'green'
        ? 'success'
        : 'warning'
    }
  }
}
</script>

<style></style>
