reciter_id: null
<template>
  <v-card :loading="loading" :disabled="loading">
    <v-card-title class="lighten py-4">
      <v-icon class="me-4 text-h1" color="primary">
        mdi-file-sync-outline
      </v-icon>
      <div class="text-h4 font-weight-bold">إضافة تكرار</div>
    </v-card-title>

    <v-card-text class="pt-6">
      <c-search-field v-model="search" clearable class="mb-6" />
      <v-expansion-panels v-model="expansion">
        <v-expansion-panel
          v-for="(student, index) in filteredStudents"
          :key="student.id"
          class="elevation-8"
        >
          <v-expansion-panel-header
            color="lighten"
            class="repeat-sticky-header min-h-45px"
          >
            <span class="text-h6 dark--text font-weight-bold">
              {{ student.name }}
            </span>

            <template #actions>
              <v-fade-transition>
                <div v-if="expansion === index" class="d-flex">
                  <c-btn
                    small
                    color="success"
                    class="me-2"
                    @click.stop="addStudentSurah"
                    >إضافة سورة</c-btn
                  >
                  <c-btn
                    small
                    color="primary"
                    class="me-2"
                    :loading="loading"
                    @click.stop="storeStudentRepeats"
                  >
                    حفظ التغييرات
                  </c-btn>
                </div>
              </v-fade-transition>
              <v-icon> $expand </v-icon>
            </template>
          </v-expansion-panel-header>
          <v-expansion-panel-content>
            <div
              v-if="studentRepeatsLoading"
              class="d-flex justify-center pt-4"
            >
              <v-progress-circular indeterminate color="primary" />
            </div>
            <div
              v-else-if="!student.repeats || !student.repeats.length"
              class="pt-4 d-flex justify-center gray-500--text font-weight-medium text-h6"
            >
              لا يوجد أي تكرارات للطالب
            </div>

            <div v-else>
              <c-search-field
                v-model="student.surahFilter"
                clearable
                class="my-3 mw-350px"
              />

              <v-row class="my-0">
                <v-col
                  v-for="(repeat, repeatIndex) in student.repeats.filter(
                    (surah) =>
                      !student.surahFilter ||
                      surah.name.includes(student.surahFilter)
                  )"
                  :key="repeatIndex"
                  cols="12"
                >
                  <div v-if="repeat.id !== -1" class="d-flex align-center mb-2">
                    <v-badge
                      inline
                      dot
                      class="me-2"
                      :color="repeat.color"
                    ></v-badge>
                    <div class="title gray-700--text font-weight-medium me-2">
                      {{ repeat.name }}
                    </div>
                    <div class="subtitle-2 gray-500--text">
                      ({{ repeat.currentRepeats }} مرة)
                    </div>
                  </div>

                  <surah-input v-else v-model="repeat.name" class="mb-2" />

                  <v-row>
                    <v-col cols="6" lg="3">
                      <c-text-field
                        v-model="repeat.repeats"
                        placeholder="التكرار"
                        class="subtitle-2"
                        dense
                        hide-details
                      ></c-text-field
                    ></v-col>

                    <v-col cols="6" lg="3">
                      <c-text-field
                        v-model="repeat.mark"
                        placeholder="العلامة"
                        class="subtitle-2"
                        dense
                        hide-details
                      ></c-text-field
                    ></v-col>

                    <v-col cols="6" lg="3">
                      <v-select
                        v-model="repeat.method"
                        placeholder="طريقة التسميع"
                        :items="methods"
                        class="subtitle-2"
                        filled
                        dense
                        hide-details
                      ></v-select
                    ></v-col>

                    <v-col cols="6" lg="3">
                      <v-autocomplete
                        v-model="repeat.reciter_id"
                        :items="reciters"
                        placeholder="الاستاذ المسمع"
                        item-value="id"
                        item-text="name"
                        filled
                        class="subtitle-2"
                        dense
                        hide-details
                        clearable
                      >
                        <template #item="{ item }">
                          <v-list-item-content>
                            <v-list-item-title v-text="item.name" />
                          </v-list-item-content>
                          <v-list-item-action>
                            <group-chip :group="item.group" />
                          </v-list-item-action>
                        </template>
                      </v-autocomplete>
                    </v-col>

                    <v-col cols="12" lg="6">
                      <c-date-picker
                        v-model="repeat.last_repeat"
                        dense
                        @input="forceUpdate"
                      />
                    </v-col>

                    <v-col cols="12" lg="6">
                      <c-text-field
                        v-model="repeat.notes"
                        placeholder="ملاحظات"
                        class="subtitle-2"
                        dense
                        hide-details
                      ></c-text-field
                    ></v-col>
                  </v-row>

                  <c-divider dashed class="my-4" />
                </v-col>
              </v-row>
            </div>
          </v-expansion-panel-content>
        </v-expansion-panel>
      </v-expansion-panels>
    </v-card-text>
  </v-card>
</template>

<script>
import { omit } from 'lodash'
import { watchSelectedGroup } from '~/mixins/index'

export default {
  mixins: [watchSelectedGroup],

  data: () => ({
    loading: false,
    studentRepeatsLoading: false,

    students: [],
    reciters: [],

    search: '',

    expansion: undefined,

    methods: [
      { text: 'تسميع', value: 'l' },
      { text: 'اونلاين', value: 'o' },
      { text: 'في الصلاة', value: 'p' },
      { text: 'مدارسة', value: 'm' },
      { text: 'مراجعة فردية', value: 's' },
      { text: 'تسميع للأهل', value: 'h' }
    ]
  }),

  async fetch() {
    this.loading = true

    this.students = await this.$store.dispatch('student/list')

    this.reciters = await this.$store.dispatch('student/lookup')

    // setup students
    this.students = this.students.map((student) => ({
      student_id: student.id,
      name: student.name
    }))

    this.loading = false
  },

  head() {
    return {
      title: 'إضافة تكرار'
    }
  },

  computed: {
    formData() {
      return this.students.filter(
        (student) =>
          !Object.values(omit(student, ['id', 'name'])).every((value) => !value)
      )
    },

    filteredStudents() {
      return this.students.filter((student) =>
        student.name.includes(this.search)
      )
    },

    activeStudent() {
      return this.filteredStudents[this.expansion] || undefined
    }
  },

  watch: {
    expansion(newVal) {
      if (newVal !== undefined) {
        this.getStudentRepeats(newVal)
      }
    }
  },

  methods: {
    addStudentSurah() {
      this.activeStudent.repeats.push({
        id: -1,
        name: '',
        repeats: '',
        last_repeat: new Date().toISOString().substr(0, 10),
        mark: '',
        notes: ''
      })

      this.$forceUpdate()
    },

    async storeStudentRepeats() {
      this.loading = true

      const repeats = this.activeStudent.repeats.filter(
        (repeat) => !!repeat.name && !!repeat.repeats
      )

      const payload = {
        studentId: this.activeStudent.student_id,
        body: repeats
      }

      await this.$store.dispatch('repeat/create', payload)

      this.loading = false
      this.expansion = undefined
    },

    async getStudentRepeats() {
      this.studentRepeatsLoading = true

      const repeats = await this.$store.dispatch(
        'repeat/studentRepeats',
        this.activeStudent.student_id
      )

      this.activeStudent.repeats = repeats.map((repeat) => ({
        id: repeat.id,
        name: repeat.name,
        color: repeat.color,
        currentRepeats: repeat.repeats,
        repeats: null,
        mark: null,
        notes: null,
        reciter_id: null,
        last_repeat: new Date().toISOString().substr(0, 10)
      }))

      this.studentRepeatsLoading = false
    },

    forceUpdate() {
      this.$forceUpdate()
    }
  }
}
</script>

<style>
.repeat-sticky-header.v-expansion-panel-header--active {
  position: sticky;
  top: 64px;
  z-index: 10;
}
</style>
