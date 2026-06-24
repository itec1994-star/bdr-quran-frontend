<template>
  <div>
    <div class="d-flex align-center mb-4">
      <div class="text-h5 font-weight-bold me-4">بناء برنامج ديناميكي</div>
      <v-spacer />
      <v-btn :disabled="saving" color="primary" depressed @click="save">
        حفظ
      </v-btn>
    </div>
    <v-card class="pa-4">
      <div class="mb-4">
        <div class="subtitle-1 mb-2">اسم البرنامج</div>
        <v-text-field
          v-model="programName"
          filled
          hide-details
          placeholder="ادخل اسم البرنامج"
        />
      </div>
      <v-divider class="my-4"></v-divider>
      <div class="d-flex align-center mb-2">
        <div class="subtitle-1 font-weight-bold">الحقول</div>
        <v-spacer />
        <v-btn color="success" small depressed @click="addField">
          إضافة حقل
        </v-btn>
      </div>
      <v-row>
        <v-col
          cols="12"
          v-for="(field, fi) in program.fields"
          :key="fi"
          class="mb-4"
        >
          <v-card class="pa-4">
            <div class="d-flex align-center mb-2">
              <v-text-field
                :value="field.name"
                filled
                hide-details
                label="اسم الحقل"
                @input="onFieldNameInput(fi, $event)"
              />
              <v-spacer />
              <v-btn icon color="error" @click="removeField(fi)">
                <v-icon>mdi-delete</v-icon>
              </v-btn>
            </div>
            <div class="mb-2">
              <v-btn-toggle
                :value="field.type || 'single'"
                mandatory
                dense
                color="primary"
                @change="onFieldTypeChange(fi, $event)"
              >
                <v-btn value="single" small>اختيار واحد</v-btn>
                <v-btn value="multi" small>اختيار متعدد</v-btn>
              </v-btn-toggle>
            </div>
            <div class="d-flex align-center mb-2">
              <div class="subtitle-2">الخيارات</div>
              <v-spacer />
              <v-btn color="primary" small depressed @click="addChoice(fi)">
                إضافة خيار
              </v-btn>
            </div>
            <v-simple-table>
              <thead>
                <tr>
                  <th>الخيار</th>
                  <th>الجواهر</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(choice, ci) in field.choices" :key="ci">
                  <td style="width:60%">
                    <v-text-field
                      :value="choice.label"
                      dense
                      filled
                      hide-details
                      placeholder="اسم الخيار"
                      @input="onChoiceLabelInput(fi, ci, $event)"
                    />
                  </td>
                  <td style="width:30%">
                    <v-text-field
                      :value="choice.gems"
                      type="number"
                      dense
                      filled
                      hide-details
                      placeholder="الجواهر"
                      @input="onChoiceGemsInput(fi, ci, $event)"
                    />
                  </td>
                  <td class="text-right" style="width:10%">
                    <v-btn icon color="error" @click="removeChoice(fi, ci)">
                      <v-icon>mdi-delete</v-icon>
                    </v-btn>
                  </td>
                </tr>
              </tbody>
            </v-simple-table>
          </v-card>
        </v-col>
      </v-row>
    </v-card>
  </div>
</template>
<script>
import { createHelpers } from 'vuex-map-fields'

const { mapFields: mapDynamic } = createHelpers({
  getterType: 'dynamic-program/getField',
  mutationType: 'dynamic-program/updateField'
})

export default {
  data: () => ({
    saving: false
  }),
  async fetch() {
    const id = this.$route.query.id
    if (id) {
      await this.$store.dispatch('dynamic-program/get', id)
    } else {
      this.$store.commit('dynamic-program/RESET_PROGRAM')
    }
  },
  computed: {
    ...mapDynamic(['program']),
    programName: {
      get() {
        return this.program?.name || ''
      },
      set(v) {
        const p = JSON.parse(JSON.stringify(this.program || { name: '', fields: [] }))
        p.name = v
        this.$store.commit('dynamic-program/SET_PROGRAM', p)
      }
    }
  },
  methods: {
    onFieldNameInput(fi, val) {
      const p = JSON.parse(JSON.stringify(this.program || { name: '', fields: [] }))
      p.fields = Array.isArray(p.fields) ? p.fields : []
      const field = p.fields[fi] || { name: '', choices: [] }
      field.name = val
      p.fields[fi] = field
      this.$store.commit('dynamic-program/SET_PROGRAM', p)
    },
    onChoiceLabelInput(fi, ci, val) {
      const p = JSON.parse(JSON.stringify(this.program || { name: '', fields: [] }))
      p.fields = Array.isArray(p.fields) ? p.fields : []
      const field = p.fields[fi] || { name: '', choices: [] }
      field.choices = Array.isArray(field.choices) ? field.choices : []
      const choice = field.choices[ci] || { label: '', gems: 0 }
      choice.label = val
      field.choices[ci] = choice
      p.fields[fi] = field
      this.$store.commit('dynamic-program/SET_PROGRAM', p)
    },
    onChoiceGemsInput(fi, ci, val) {
      const p = JSON.parse(JSON.stringify(this.program || { name: '', fields: [] }))
      p.fields = Array.isArray(p.fields) ? p.fields : []
      const field = p.fields[fi] || { name: '', choices: [] }
      field.choices = Array.isArray(field.choices) ? field.choices : []
      const choice = field.choices[ci] || { label: '', gems: 0 }
      const num = Number(val)
      choice.gems = isNaN(num) ? 0 : num
      field.choices[ci] = choice
      p.fields[fi] = field
      this.$store.commit('dynamic-program/SET_PROGRAM', p)
    },
    addField() {
      const p = JSON.parse(JSON.stringify(this.program || { name: '', fields: [] }))
      p.fields = Array.isArray(p.fields) ? p.fields : []
      p.fields.push({ name: '', type: 'single', choices: [] })
      this.$store.commit('dynamic-program/SET_PROGRAM', p)
    },
    removeField(fi) {
      const p = JSON.parse(JSON.stringify(this.program || { name: '', fields: [] }))
      p.fields = Array.isArray(p.fields) ? p.fields : []
      p.fields.splice(fi, 1)
      this.$store.commit('dynamic-program/SET_PROGRAM', p)
    },
    addChoice(fi) {
      const p = JSON.parse(JSON.stringify(this.program || { name: '', fields: [] }))
      p.fields = Array.isArray(p.fields) ? p.fields : []
      const field = p.fields[fi] || { name: '', choices: [] }
      field.choices = Array.isArray(field.choices) ? field.choices : []
      field.choices.push({ label: '', gems: 0 })
      p.fields[fi] = field
      this.$store.commit('dynamic-program/SET_PROGRAM', p)
    },
    onFieldTypeChange(fi, type) {
      const p = JSON.parse(JSON.stringify(this.program || { name: '', fields: [] }))
      p.fields = Array.isArray(p.fields) ? p.fields : []
      const field = p.fields[fi] || { name: '', choices: [] }
      field.type = type
      p.fields[fi] = field
      this.$store.commit('dynamic-program/SET_PROGRAM', p)
    },
    removeChoice(fi, ci) {
      const p = JSON.parse(JSON.stringify(this.program || { name: '', fields: [] }))
      p.fields = Array.isArray(p.fields) ? p.fields : []
      const field = p.fields[fi] || { name: '', choices: [] }
      field.choices = Array.isArray(field.choices) ? field.choices : []
      field.choices.splice(ci, 1)
      p.fields[fi] = field
      this.$store.commit('dynamic-program/SET_PROGRAM', p)
    },
    async save() {
      this.saving = true
      try {
        if (this.program.id) {
          await this.$store.dispatch('dynamic-program/update')
        } else {
          const created = await this.$store.dispatch('dynamic-program/create')
          this.$router.replace(`/dynamic-programs/builder?id=${created.id}`)
        }
      } finally {
        this.saving = false
      }
    }
  }
}
</script>
<style></style>
