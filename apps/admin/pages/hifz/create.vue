<template>
  <v-card :disabled="loading" :loading="loading">
    <v-form @submit.prevent="submitForm">
      <v-card-title class="lighten py-4">
        <v-icon class="me-4 text-h1" color="primary">
          mdi-book-open-page-variant-outline
        </v-icon>
        <div class="text-h4 font-weight-bold">إضافة انتاج حفظ</div>

        <v-spacer />
        <save-btn :loading="loading"> حفظ التغييرات </save-btn>
      </v-card-title>

      <v-card-text class="pt-6">
        <v-row class="mb-2">
          <v-col cols="12" md="6" xl="4">
            <div class="text-h6 mb-1">التاريخ</div>
            <c-date-picker v-model="date" />
          </v-col>
        </v-row>

        <v-expansion-panels v-model="expansion" multiple>
          <v-expansion-panel
            v-for="student in students"
            :key="student.id"
            class="elevation-8"
          >
            <v-expansion-panel-header color="lighten" class="min-h-40px">
              <span class="text-h6 dark--text font-weight-bold">
                {{ student.student_name }}
              </span>
            </v-expansion-panel-header>
            <v-expansion-panel-content>
              <v-row class="my-0">
                <v-col cols="12" md="6" xl="4">
                  <div class="subtitle-2 gray-700--text mb-1">الجديد</div>

                  <c-text-field
                    v-model="student.new_pages"
                    type="number"
                    hide-details
                    placeholder="ادخل صفحات الجديد"
                  ></c-text-field>
                </v-col>

                <v-col cols="12" md="6" xl="4">
                  <div class="subtitle-2 gray-700--text mb-1">صفحات القديم</div>

                  <c-text-field
                    v-model="student.old_pages"
                    type="number"
                    hide-details
                    placeholder="ادخل صفحات القديم"
                  ></c-text-field>
                </v-col>

                <v-col cols="12" md="6" xl="4">
                  <div class="subtitle-2 gray-700--text mb-1 required">
                    اسم السورة
                  </div>

                  <surah-input v-model="student.name" />
                </v-col>

                <v-col cols="12" md="6" xl="4">
                  <div class="subtitle-2 gray-700--text mb-1">
                    مواعيد الاونلاين
                  </div>

                  <c-text-field
                    v-model="student.onlines"
                    type="number"
                    hide-details
                    placeholder="ادخل مواعيد الاونلاين"
                  ></c-text-field>
                </v-col>

                <v-col cols="12" md="6" xl="4">
                  <div class="subtitle-2 gray-700--text mb-1">ملاحظات</div>

                  <c-text-field
                    v-model="student.details"
                    hide-details
                    placeholder="ادخل الملاحظات"
                  ></c-text-field>
                </v-col>
              </v-row>
            </v-expansion-panel-content>
          </v-expansion-panel>
        </v-expansion-panels>
      </v-card-text>
    </v-form>
  </v-card>
</template>

<script>
import { omit, omitBy } from 'lodash'
import { watchSelectedGroup } from '~/mixins/index'

export default {
  mixins: [watchSelectedGroup],

  data: () => ({
    loading: false,
    students: [],
    date: new Date().toISOString().substr(0, 10),

    expansion: []
  }),

  async fetch() {
    this.loading = true

    this.students = await this.$store.dispatch('student/list')

    // setup students
    this.students = this.students.map((student) => ({
      student_id: student.id,
      student_name: student.name,
      name: undefined,
      new_pages: undefined,
      old_pages: undefined,
      onlines: undefined,
      details: undefined,
      reciter_id: null
    }))

    this.expansion = [...Array(this.students.length).keys()]

    this.loading = false
  },

  head() {
    return {
      title: 'إضافة انتاج حفظ'
    }
  },

  computed: {
    formData() {
      return this.students
        .filter((student) => student.new_pages || student.old_pages)
        .map((student) => ({
          student_id: student.student_id,
          new_pages: student.new_pages,
          old_pages: student.old_pages,
          name: student.name,
          date: this.date,
          status: 'accepted'
        }))
    }
  },

  methods: {
    async submitForm() {
      this.loading = true

      try {
        await this.$store.dispatch('hifz/create', this.formData)

        this.$router.push('/hifz')
      } catch (error) {}

      this.loading = false
    }
  }
}
</script>

<style></style>
