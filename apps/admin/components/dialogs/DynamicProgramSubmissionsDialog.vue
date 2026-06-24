<template>
  <v-dialog v-model="model" max-width="800">
    <v-card>
      <v-card-title class="font-weight-bold">سجلات البرنامج</v-card-title>
      <v-card-text>
        <v-progress-linear v-if="loading" indeterminate color="primary" />
        <div v-else>
          <div class="subtitle-1 mb-2">
            عدد السجلات: <span class="font-weight-bold">{{ submissions.count }}</span>
          </div>
          <v-simple-table>
            <thead>
              <tr>
                <th>التاريخ</th>
                <th>الجواهر</th>
                <th>التفاصيل</th>
                <th style="width: 100px">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, i) in submissions.list" :key="row.id || i">
                <!-- View mode -->
                <template v-if="editingId !== row.id">
                  <td>{{ row.date }}</td>
                  <td>{{ row.total_gems }}</td>
                  <td>
                    <pre class="mb-0" style="white-space: pre-wrap">{{ formatSelections(row.selections) }}</pre>
                  </td>
                  <td>
                    <v-btn icon small @click="startEdit(row)" title="تعديل">
                      <v-icon small>mdi-pencil</v-icon>
                    </v-btn>
                    <v-btn icon small color="red" @click="confirmDelete(row)" title="حذف">
                      <v-icon small>mdi-delete</v-icon>
                    </v-btn>
                  </td>
                </template>
                <!-- Edit mode -->
                <template v-else>
                  <td>
                    <v-text-field
                      v-model="editForm.date"
                      type="date"
                      dense
                      hide-details
                    />
                  </td>
                  <td>--</td>
                  <td>
                    <div v-if="programFields.length">
                      <div v-for="(field, fi) in programFields" :key="fi" class="mb-2">
                        <div class="caption font-weight-bold">{{ field.label || `حقل ${fi + 1}` }}</div>
                        <!-- Multi-select field -->
                        <template v-if="field.type === 'multi'">
                          <v-checkbox
                            v-for="(choice, ci) in (field.choices || [])"
                            :key="ci"
                            v-model="editForm.selections[fi]"
                            :label="`${choice.label || `خيار ${ci + 1}`} (${choice.gems || 0} 💎)`"
                            :value="ci"
                            dense
                            hide-details
                            multiple
                            class="mt-0"
                          />
                        </template>
                        <!-- Single-select field -->
                        <template v-else>
                          <v-radio-group
                            v-model="editForm.selections[fi]"
                            dense
                            hide-details
                            class="mt-0"
                          >
                            <v-radio
                              v-for="(choice, ci) in (field.choices || [])"
                              :key="ci"
                              :label="`${choice.label || `خيار ${ci + 1}`} (${choice.gems || 0} 💎)`"
                              :value="ci"
                            />
                          </v-radio-group>
                        </template>
                      </div>
                    </div>
                    <div v-else class="caption grey--text">لا توجد حقول للبرنامج</div>
                  </td>
                  <td>
                    <v-btn icon small color="green" :loading="saving" @click="saveEdit(row)" title="حفظ">
                      <v-icon small>mdi-check</v-icon>
                    </v-btn>
                    <v-btn icon small @click="cancelEdit" title="إلغاء">
                      <v-icon small>mdi-close</v-icon>
                    </v-btn>
                  </td>
                </template>
              </tr>
            </tbody>
          </v-simple-table>
        </div>
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn text color="primary" @click="model = false">إغلاق</v-btn>
      </v-card-actions>
    </v-card>

    <!-- Delete confirmation dialog -->
    <v-dialog v-model="deleteDialog" max-width="400">
      <v-card>
        <v-card-title>تأكيد الحذف</v-card-title>
        <v-card-text>
          هل أنت متأكد من حذف سجل بتاريخ {{ deleteTarget && deleteTarget.date }}؟
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn text @click="deleteDialog = false">إلغاء</v-btn>
          <v-btn color="red" text :loading="deleting" @click="doDelete">حذف</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-dialog>
</template>
<script>
export default {
  props: {
    value: { type: Boolean, default: false },
    programId: { type: [Number, String], required: true },
    studentId: { type: [Number, String], required: true },
    program: { type: Object, default: null }
  },
  data: () => ({
    loading: false,
    saving: false,
    deleting: false,
    submissions: { count: 0, list: [] },
    editingId: null,
    editForm: { date: '', selections: {} },
    deleteDialog: false,
    deleteTarget: null
  }),
  computed: {
    model: {
      get() {
        return this.value
      },
      set(v) {
        this.$emit('input', v)
      }
    },
    programFields() {
      return (this.program && this.program.fields) || []
    }
  },
  watch: {
    model(val) {
      if (val) {
        this.cancelEdit()
        this.load()
      }
    }
  },
  methods: {
    async load() {
      this.loading = true
      try {
        const res = await this.$store.dispatch('dynamic-program/studentSubmissions', {
          programId: this.programId,
          studentId: this.studentId
        })
        this.submissions = res || { count: 0, list: [] }
      } finally {
        this.loading = false
      }
    },
    formatSelections(sel) {
      if (!sel) return ''
      try {
        const entries = Object.entries(sel)
        return entries.map(([fi, ci]) => {
          const field = this.programFields[fi]
          const fieldLabel = (field && field.label) || `حقل ${Number(fi) + 1}`
          if (Array.isArray(ci)) {
            const labels = ci.map((c) => {
              const choice = field && field.choices && field.choices[c]
              return (choice && choice.label) || `خيار ${Number(c) + 1}`
            }).join('، ')
            return `${fieldLabel}: ${labels}`
          }
          const choice = field && field.choices && field.choices[ci]
          const choiceLabel = (choice && choice.label) || `خيار ${Number(ci) + 1}`
          return `${fieldLabel}: ${choiceLabel}`
        }).join('\n')
      } catch {
        return JSON.stringify(sel, null, 2)
      }
    },
    startEdit(row) {
      this.editingId = row.id
      const selections = {}
      if (row.selections) {
        for (const [fi, ci] of Object.entries(row.selections)) {
          if (Array.isArray(ci)) {
            selections[fi] = ci.map(Number)
          } else {
            selections[fi] = Number(ci)
          }
        }
      }
      this.editForm = {
        date: row.date,
        selections
      }
    },
    cancelEdit() {
      this.editingId = null
      this.editForm = { date: '', selections: {} }
    },
    async saveEdit(row) {
      this.saving = true
      try {
        const result = await this.$store.dispatch('dynamic-program/updateSubmission', {
          submissionId: row.id,
          selections: this.editForm.selections,
          date: this.editForm.date !== row.date ? this.editForm.date : null
        })
        if (result) {
          this.cancelEdit()
          await this.load()
        }
      } finally {
        this.saving = false
      }
    },
    confirmDelete(row) {
      this.deleteTarget = row
      this.deleteDialog = true
    },
    async doDelete() {
      if (!this.deleteTarget) return
      this.deleting = true
      try {
        const ok = await this.$store.dispatch('dynamic-program/deleteSubmission', this.deleteTarget.id)
        if (ok) {
          this.deleteDialog = false
          this.deleteTarget = null
          await this.load()
        }
      } finally {
        this.deleting = false
      }
    }
  }
}
</script>
<style></style>
