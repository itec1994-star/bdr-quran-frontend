<template>
  <v-dialog
    width="1000"
    :loading="loading"
    :value="value"
    @input="$emit('input', false)"
  >
    <v-card>
      <v-card-text class="pa-6 px-md-12">
        <validation-observer ref="form">
          <v-form @submit.prevent="submitForm">
            <div class="flex-between mb-6">
              <div class="text-h3 font-weight-medium">معلومات المجموعة</div>

              <close-btn @click="closeDialog" />
            </div>

            <div class="text-h6 required mb-1">اسم المجموعة</div>

            <validation-provider
              v-slot="{ errors }"
              name="اسم المجموعة"
              rules="required"
            >
              <c-text-field
                v-model="slug"
                :error-messages="errors"
                placeholder="ادخل اسم المجموعة"
              ></c-text-field>
            </validation-provider>

            <div class="text-h6 required mb-1">الاسم ضمن الرابط</div>

            <validation-provider
              v-slot="{ errors }"
              name="اسم المجموعة"
              rules="required"
            >
              <c-text-field
                v-model="name"
                :error-messages="errors"
                placeholder="ادخل اسم المجموعة"
              ></c-text-field>
            </validation-provider>

            <div class="text-h6 mb-1">التثقيل</div>

            <c-text-field
              v-model="level"
              placeholder="ادخل قيمة التثقيل"
            ></c-text-field>



            <v-tabs v-if="editMode" class="mt-8" v-model="tab">
              <v-tab>الطلاب</v-tab>
              <v-tab>المدرسون</v-tab>
              <v-tab>الفرق</v-tab>
              <v-tab>عمليات جماعية</v-tab>
              <v-tab-item>
                <div style="max-height: 500px; overflow-y: auto;">
                  <v-data-table
                    :items="groupStudents"
                    :headers="studentHeaders"
                    :loading="loadingStudents"
                    :items-per-page="-1"
                    hide-default-footer
                    item-key="id"
                    show-select
                    v-model="selectedStudentItems"
                  >
                  <template #[`item.name`]="{ item }">
                    <div class="d-flex align-center my-3">
                      <c-avatar
                        :image-url="`${$config.baseURL}${item.image}` || undefined"
                        icon="mdi-account-outline"
                        class="me-4"
                      ></c-avatar>
                      <nuxt-link :to="`/students/${item.id}`">
                        <div class="dark--text subtitle-1 font-weight-medium primary--text:hover">
                          {{ item.name }}
                        </div>
                      </nuxt-link>
                    </div>
                  </template>
                  <template #[`item.team_name`]="{ item }">
                    <v-chip v-if="teamNameFor(item)" small>{{ teamNameFor(item) }}</v-chip>
                  </template>
                  </v-data-table>
                </div>
                <div class="d-flex mt-4">
                  <v-autocomplete
                    v-model="targetGroup"
                    :items="groupsList"
                    dense
                    filled
                    hide-details
                    placeholder="اختر المجموعة الهدف للنقل"
                    class="mw-300px me-4"
                  />
                  <c-btn
                    color="warning"
                    class="me-2"
                    :disabled="!selectedStudentIds.length || !targetGroup"
                    :loading="loadingStudents"
                    @click="bulkMove"
                  >
                    نقل المحددين
                  </c-btn>
                  <v-spacer />
                  <c-btn
                    color="error"
                    :disabled="!selectedStudentIds.length"
                    :loading="loadingStudents"
                    @click="bulkDelete"
                  >
                    حذف المحددين
                  </c-btn>
                </div>
              </v-tab-item>
              <v-tab-item>
                <div class="d-flex mb-4">
                  <v-autocomplete
                    v-model="newTeacherGroup"
                    :items="groupsList"
                    dense
                    filled
                    hide-details
                    placeholder="اختر المجموعة"
                    class="mw-300px me-4"
                    @change="loadNewTeacherGroupStudents"
                  />
                  <v-autocomplete
                    v-model="newTeacherId"
                    :items="newTeacherGroupStudents"
                    dense
                    filled
                    hide-details
                    placeholder="اختر المدرس"
                    class="mw-300px me-4"
                  />
                  <v-select
                    v-model="newTeacherRole"
                    :items="teacherRoles"
                    dense
                    filled
                    hide-details
                    placeholder="اختر الدور"
                    class="mw-250px me-4"
                  />
                  <c-btn color="primary" :disabled="!newTeacherId" :loading="loadingTeachers" @click="quickAddTeacher">
                    إضافة مدرس
                  </c-btn>
                </div>
                <div class="d-flex align-center mb-2">
                  <div class="text-body-2">
                    المحددون: {{ selectedTeacherIds.length }}
                  </div>
                  <v-spacer />
                  <c-btn
                    color="error"
                    :disabled="!selectedTeacherIds.length"
                    :loading="loadingTeachers"
                    @click="bulkRemoveTeachers"
                  >
                    إزالة المحددين
                  </c-btn>
                </div>
                <div style="max-height: 500px; overflow-y: auto;">
                  <v-data-table
                    :items="teacherCandidates"
                    :headers="teacherHeaders"
                    :loading="loadingTeachers"
                    :items-per-page="-1"
                    hide-default-footer
                    item-key="id"
                    show-select
                    v-model="selectedTeacherItems"
                  >
                  <template #[`item.name`]="{ item }">
                    <div class="dark--text subtitle-1 font-weight-medium">
                      {{ item.name }}
                    </div>
                  </template>
                  <template #[`item.role`]="{ item }">
                    <v-select
                      dense
                      hide-details
                      filled
                      :items="teacherRolesWithNone"
                      v-model="editedTeacherRoles[item.id]"
                      class="mw-250px"
                    />
                  </template>
                  <template #[`item.actions`]="{ item }">
                    <c-action-menu>
                      <v-list-item :disabled="loadingTeachers" @click="removeIfAssigned(item.id)">
                        <v-list-item-icon>
                          <v-icon color="error">mdi-delete-outline</v-icon>
                        </v-list-item-icon>
                        <v-list-item-title>إزالة المدرس</v-list-item-title>
                      </v-list-item>
                    </c-action-menu>
                  </template>
                </v-data-table>
                </div>
              </v-tab-item>
              <v-tab-item>
                <group-teams-tab
                  :group-id="id"
                  :students="groupStudents"
                />
              </v-tab-item>
              <v-tab-item>
                <v-textarea
                  v-model="bulkAddText"
                  rows="6"
                  placeholder="أدخل كل طالب في سطر: الاسم, الرقم السري"
                />
                <div class="d-flex mt-4">
                  <v-spacer />
                  <c-btn color="primary" :disabled="!bulkAddText" :loading="loadingStudents" @click="bulkCreate">
                    إضافة جماعية
                  </c-btn>
                </div>
              </v-tab-item>
            </v-tabs>

            <div class="d-flex mt-6">
              <v-spacer></v-spacer>
              <c-btn class="me-2" @click="closeDialog"> الغاء </c-btn>

              <c-btn color="primary" type="submit" :loading="loading">
                حفظ التغييرات
              </c-btn>
            </div>
          </v-form>
        </validation-observer>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script>
import { ValidationObserver, ValidationProvider } from 'vee-validate'
import { createHelpers } from 'vuex-map-fields'
import GroupTeamsTab from '~/components/groups/GroupTeamsTab.vue'

const { mapFields: mapGroup } = createHelpers({
  getterType: 'group/getField',
  mutationType: 'group/updateField'
})

export default {
  components: {
    ValidationObserver,
    ValidationProvider,
    GroupTeamsTab
  },

  props: {
    value: { type: Boolean, default: false }
  },

  data() {
    return {
      loading: false,
      tab: null,
      loadingStudents: false,
      loadingTeachers: false,
      selectedStudentItems: [],
      selectedTeacherItems: [],
      targetGroup: null,
      editedTeacherRoles: {},
      newTeacherGroup: null,
      newTeacherGroupStudents: [],
      newTeacherId: null,
      newTeacherRole: 'assistant_teacher',
      bulkAddText: ''
    }
  },

  async fetch() {
    if (this.editMode) {
      await this.$store.dispatch('group/get')
      await this.$store.dispatch('permission/list')
      await this.$store.dispatch('group/loadPermissions', this.id)
      this.loadingStudents = true
      await this.$store.dispatch('group/loadStudents')
      this.loadingStudents = false
      this.loadingTeachers = true
      await this.$store.dispatch('group/loadTeacherAssignments')
      await this.$store.dispatch('group/loadTeacherCandidates')
      // initialize edited roles from current assignments only
      this.editedTeacherRoles = { ...this.currentTeacherRoles }
      this.loadingTeachers = false
      await this.$store.dispatch('group/loadTeams')
    } else this.$store.commit('group/RESET_GROUP')
  },

  computed: {
    ...mapGroup([
      'group.id',
      'group.name',
      'group.slug',
      'group.level',
      'group.permissions'
    ]),
    editMode() {
      return !!this.id
    },

    permissionsList() {
      return this.$store.getters['permission/permissions']
    },
    groupStudents() {
      return this.$store.state.group.groupStudents
    },
    teacherAssignments() {
      return this.$store.state.group.teacherAssignments
    },
    teacherCandidates() {
      return this.$store.state.group.teacherCandidates
    },
    groupsList() {
      return this.$store.getters['group/groupsList']
    },
    selectedStudentIds() {
      return this.selectedStudentItems.map((i) => i.id)
    },
    selectedTeacherIds() {
      return this.selectedTeacherItems.map((i) => i.id)
    },
    studentHeaders() {
      return [
        { value: 'name', text: 'الاسم' },
        { value: 'team_name', text: 'الفريق' }
      ]
    },
    teacherHeaders() {
      return [
        { value: 'name', text: 'المدرس' },
        { value: 'role', text: 'الدور' },
        { value: 'actions', text: '' }
      ]
    },
    teacherRoles() {
      return [
        { text: 'استاذ حلقة', value: 'circle_teacher' },
        { text: 'استاذ قران', value: 'quran_teacher' },
        { text: 'استاذ مسمع', value: 'assistant_teacher' }
      ]
    },
    teacherRolesWithNone() {
      return [
        { text: 'بدون', value: 'none' },
        ...this.teacherRoles
      ]
    },
    currentTeacherRoles() {
      const map = {}
      this.teacherAssignments.forEach((a) => {
        map[a.student_id] = a.role
      })
      return map
    }
  },

  methods: {
    teamNameFor(student) {
      if (!student.team_id) return null
      const team = this.$store.state.group.teams.find((t) => t.id === student.team_id)
      return team ? team.name : null
    },

    closeDialog() {
      this.$emit('input', false)
    },

    async submitForm() {
      if (!(await this.$refs.form.validate())) return

      this.loading = true

      const submitfunction = this.editMode ? this.updateGroup : this.createGroup

      submitfunction()
        .then(() => {
          this.closeDialog()
        })
        .finally(() => {
          this.loading = false
        })
    },

    async updateGroup() {
      await this.$store.dispatch('group/update')
      await this.applyTeacherRoles()
    },

    async createGroup() {
      await this.$store.dispatch('group/create')
    },

    async bulkDelete() {
      if (!this.selectedStudentIds?.length) return
      const confirmValue = window.prompt(
        'لحذف الطلاب بشكل نهائي اكتب DELETE ثم اضغط موافق:'
      )
      if (!confirmValue) return
      this.loadingStudents = true
      try {
        await this.$store.dispatch('group/bulkDeleteStudents', {
          studentIds: this.selectedStudentIds,
          confirm: confirmValue
        })
        this.selectedStudentItems = []
        this.$store.commit('SHOW_SUCCESS_MESSAGE', 'تم حذف الطلاب بنجاح')
      } finally {
        this.loadingStudents = false
      }
    },

    async bulkMove() {
      const target = this.groupsList.find((g) => g.value === this.targetGroup)
      const targetGroupId = this.$store.state.group.groups.find((g) => g.name === target.value)?.id
      if (!targetGroupId) return
      this.loadingStudents = true
      await this.$store.dispatch('group/bulkMoveStudents', {
        targetGroupId,
        studentIds: this.selectedStudentIds
      })
      this.selectedStudentItems = []
      this.targetGroup = null
      this.loadingStudents = false
    },

    async bulkCreate() {
      const students = this.bulkAddText
        .split('\n')
        .map((line) => line.trim())
        .filter((line) => line.length > 0)
        .map((line) => {
          const parts = line.split(',')
          const name = parts[0]?.trim()
          const secret = parts[1]?.trim() || null
          return { name, secret_code: secret }
        })
        .filter((s) => s.name)
      if (!students.length) return
      this.loadingStudents = true
      await this.$store.dispatch('group/bulkCreateStudents', students)
      this.bulkAddText = ''
      this.loadingStudents = false
    },

    async applyTeacherRoles() {
      this.loadingTeachers = true
      const desired = this.editedTeacherRoles
      const current = this.currentTeacherRoles
      const ids = Object.keys(desired)
      for (const id of ids) {
        const newRole = desired[id] || 'none'
        const curRole = current[id] || 'none'
        if (newRole === curRole) continue
        if (curRole !== 'none') {
          await this.$store.dispatch('group/removeTeacherRole', {
            studentId: Number(id),
            role: curRole
          })
        }
        if (newRole !== 'none') {
          await this.$store.dispatch('group/addTeacherRole', {
            studentId: Number(id),
            role: newRole
          })
        }
      }
      await this.$store.dispatch('group/loadTeacherAssignments')
      this.loadingTeachers = false
    },

    async quickAddTeacher() {
      if (!this.newTeacherId) return
      this.loadingTeachers = true
      try {
        await this.$store.dispatch('group/addTeacherRole', {
          studentId: this.newTeacherId,
          role: this.newTeacherRole || 'assistant_teacher'
        })
        this.editedTeacherRoles[this.newTeacherId] = this.newTeacherRole || 'assistant_teacher'
        this.$store.commit('SHOW_SUCCESS_MESSAGE', 'تمت إضافة المدرس بنجاح')
      } catch (err) {
        const msg = err?.response?.data?.message || 'تعذر إضافة المدرس'
        this.$store.commit('SHOW_ERROR_MESSAGE', msg)
      } finally {
        this.newTeacherId = null
        this.newTeacherGroup = null
        this.newTeacherGroupStudents = []
        this.newTeacherRole = 'assistant_teacher'
        await this.$store.dispatch('group/loadTeacherAssignments')
        this.loadingTeachers = false
      }
    },

    async removeIfAssigned(studentId) {
      const role = this.currentTeacherRoles[studentId]
      this.loadingTeachers = true
      try {
        await this.$store.dispatch('group/removeTeacherRole', { studentId, role })
        this.editedTeacherRoles[studentId] = 'none'
        this.selectedTeacherItems = this.selectedTeacherItems.filter(
          (t) => t.id !== studentId
        )
        await this.$store.dispatch('group/loadTeacherAssignments')
        await this.$store.dispatch('group/loadTeacherCandidates')
        this.$store.commit('SHOW_SUCCESS_MESSAGE', 'تمت إزالة المدرس من المجموعة')
      } finally {
        this.loadingTeachers = false
      }
    },

    async bulkRemoveTeachers() {
      if (!this.selectedTeacherIds?.length) return
      const ids = [...this.selectedTeacherIds]
      const confirmValue = window.prompt(
        'لإزالة صلاحيات المدرسين من المجموعة اكتب REMOVE ثم اضغط موافق:'
      )
      if (!confirmValue) return
      if (confirmValue.trim().toUpperCase() !== 'REMOVE') return

      this.loadingTeachers = true
      try {
        await this.$store.dispatch('group/bulkRemoveTeachers', ids)
        this.selectedTeacherItems = []
        ids.forEach((id) => {
          this.editedTeacherRoles[id] = 'none'
        })
        this.$store.commit('SHOW_SUCCESS_MESSAGE', 'تمت إزالة المدرسين من المجموعة')
      } finally {
        this.loadingTeachers = false
      }
    },

    async loadNewTeacherGroupStudents() {
      this.newTeacherGroupStudents = []
      this.newTeacherId = null
      if (!this.newTeacherGroup) return
      const students = await this.$store.dispatch('group/fetchStudentsByGroup', this.newTeacherGroup)
      this.newTeacherGroupStudents = students.map((s) => ({ text: s.name, value: s.id }))
    }
  }
}
</script>
