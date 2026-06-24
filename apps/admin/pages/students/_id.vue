<template>
  <validation-observer ref="form">
    <v-form @submit.prevent="submitForm">
      <v-alert v-if="editMode && idle" color="warning" text class="mb-8">
        <div class="flex-between flex-wrap">
          الطالب حاليا في مرحلة التعطيل وبالتالي لن يتم عرض بياناته ضمن الموقع
          الا بعد تفعيله
          <v-btn color="warning" @click="updateStudentIdle(false)">
            تفعيل الطالب
          </v-btn>
        </div>
      </v-alert>

      <v-card class="mb-8">
        <v-card-title class="lighten py-4">
          <v-icon class="me-4 text-h1" color="primary">
            mdi-account-plus-outline
          </v-icon>
          <div class="text-h4 font-weight-bold">معلومات الطالب</div>

          <v-spacer></v-spacer>
          <save-btn type="submit" :loading="loading">حفظ التغييرات</save-btn>
        </v-card-title>

        <v-card-text class="pt-6">
          <v-row>
            <v-col cols="12" md="6">
              <div class="title required mb-1">الاسم</div>
              <validation-provider
                v-slot="{ errors }"
                name="اسم الطالب"
                rules="required"
              >
                <c-text-field
                  v-model="name"
                  :error-messages="errors"
                  placeholder="ادخل الاسم"
                ></c-text-field>
              </validation-provider>
            </v-col>

            <v-col cols="12" md="6">
              <div class="title required mb-1">المجموعة</div>
              <validation-provider
                v-slot="{ errors }"
                name="المجموعة"
                rules="required"
              >
                <v-autocomplete
                  v-model="group"
                  :items="$store.getters['group/filteredGroups']"
                  placeholder="اختر المجموعة"
                  :error-messages="errors"
                  filled
                ></v-autocomplete>
              </validation-provider>
            </v-col>

            <v-col cols="12" md="6">
              <div class="title required mb-1">الرقم السري</div>
              <validation-provider
                v-slot="{ errors }"
                name="الرقم السري"
                rules="required|min:3|max:6"
              >
                <c-text-field
                  v-model.number="secret_code"
                  type="number"
                  placeholder="ادخل الرقم السري"
                  :error-messages="errors"
                ></c-text-field>
              </validation-provider>
            </v-col>

            <v-col cols="12" md="6">
              <div class="title required mb-1">الترتيب</div>
              <validation-provider
                v-slot="{ errors }"
                name="الترتيب"
                rules="required"
              >
                <c-text-field
                  v-model.number="sort_num"
                  type="number"
                  placeholder="ادخل الترتيب"
                  :error-messages="errors"
                ></c-text-field>
              </validation-provider>
            </v-col>
          </v-row>

          <v-row>
            <v-col cols="12" md="6">
              <v-switch v-model="seventh_rule_flag" color="error" inset>
                <template #label>
                  <div class="error--text font-weight-bold text-h6 ms-4">
                    تفعيل ركن الـ 7
                  </div>
                </template>
              </v-switch>
            </v-col>

            <v-col cols="12" md="6">
              <v-switch v-model="on_ijaza" color="success" inset>
                <template #label>
                  <div class="success--text font-weight-bold text-h6 ms-4">
                    على الاجازة
                  </div>
                </template>
              </v-switch>
            </v-col>
          </v-row>
        </v-card-text>
      </v-card>
    </v-form>

    <v-card v-if="editMode">
      <v-card-title class="lighten py-4">
        <v-icon class="me-4 text-h1" color="primary">
          mdi-lock-plus-outline
        </v-icon>
        <div class="text-h4 font-weight-bold">الصلاحيات</div>

        <v-spacer></v-spacer>

        <save-btn :loading="permissionsLoading" light @click="syncPermissions">
          تعديل الصلاحيات
        </save-btn>
      </v-card-title>

      <v-card-text class="pt-6">
        <div class="title mb-1">الصلاحيات المسندة</div>
        <v-chip-group v-model="permissions" column multiple color="primary">
          <v-chip
            v-for="permission in permissionsList"
            :key="permission.id"
            :value="permission.id"
            small
            :color="
              permissions && permissions.includes(permission.id)
                ? 'primary'
                : ''
            "
          >
            {{ permission.slug }}
          </v-chip>
        </v-chip-group>
      </v-card-text>
    </v-card>

    <v-alert v-if="editMode && !idle" color="warning" text class="mt-8">
      <div class="flex-between flex-wrap">
        عند تعطيل الطالب سيتم إخفاؤه من قائمة الطلاب ولكن ستبقى معلوماته محفوظة
        <v-btn color="warning" @click="updateStudentIdle(true)">
          تعطيل الطالب
        </v-btn>
      </div>
    </v-alert>
  </validation-observer>
</template>

<script>
import { createHelpers } from 'vuex-map-fields'
import { ValidationObserver, ValidationProvider } from 'vee-validate'

// two way binding for vuex data
const { mapFields: mapStudent } = createHelpers({
  getterType: 'student/getField',
  mutationType: 'student/updateField'
})

export default {
  components: { ValidationObserver, ValidationProvider },

  data: () => ({
    loading: false,
    permissionsLoading: false,
    studentId: undefined
  }),

  async fetch() {
    this.loading = true

    this.$store.commit('student/RESET_STUDENT')

    this.studentId = this.$route.params.id

    await this.$store.dispatch('permission/list')

    if (this.editMode) await this.$store.dispatch('student/get', this.studentId)

    this.loading = false
  },

  head() {
    return {
      title: `${this.name ? this.name : 'معلومات الطالب'}`
    }
  },

  computed: {
    ...mapStudent([
      'student',
      'student.name',
      'student.group',
      'student.secret_code',
      'student.sort_num',
      'student.seventh_rule_flag',
      'student.on_ijaza',
      'student.permissions',
      'student.idle'
    ]),

    editMode() {
      return this.studentId !== 'create'
    },

    permissionsList() {
      return this.$store.getters['permission/permissions']
    }
  },

  methods: {
    async submitForm() {
      if (!(await this.$refs.form.validate())) return

      this.loading = true

      const submitfunction = this.editMode
        ? this.updateStudent
        : this.createStudent

      submitfunction()
        .then(() => {
          this.$router.push('/students')
        })
        .finally(() => {
          this.loading = false
        })
    },

    async updateStudent() {
      await this.$store.dispatch('student/update', this.studentId)
    },

    async createStudent() {
      await this.$store.dispatch('student/create')
    },

    async syncPermissions() {
      const permissions = await this.$store.dispatch('student/syncPermissions')

      this.permissions = permissions.map((permission) => permission.id)

      this.permissionsLoading = false
    },

    updateStudentIdle(idle) {
      this.$store.dispatch('student/setIdle', idle)

      this.$fetch()
    }
  }
}
</script>

<style></style>
