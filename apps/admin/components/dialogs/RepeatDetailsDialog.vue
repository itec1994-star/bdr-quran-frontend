<template>
  <v-dialog
    width="600"
    :loading="loading"
    :value="value"
    @input="$emit('input', false)"
  >
    <v-card>
      <v-card-text class="pa-6 px-md-12">
        <v-form @submit.prevent="submitForm">
          <div class="flex-between mb-6">
            <div class="text-h3 font-weight-medium">معلومات التكرار</div>

            <close-btn @click="closeDialog" />
          </div>

          <v-row>
            <v-col cols="12" md="6">
              <div class="text-h6 mb-1">السورة</div>

              <surah-input v-model="name"></surah-input>
            </v-col>

            <v-col cols="12" md="6">
              <div class="text-h6 mb-1">مرات التكرار</div>

              <c-text-field
                v-model="repeats"
                type="number"
                hide-details
                placeholder=" أدخل مرات التكرار"
              ></c-text-field>
            </v-col>

            <v-col cols="12" md="6">
              <div class="text-h6 mb-1">العلامة</div>

              <c-text-field
                v-model="mark"
                type="number"
                hide-details
                placeholder="أدخل العلامة"
              ></c-text-field>
            </v-col>

            <v-col cols="12" md="6">
              <div class="text-h6 mb-1">ملاحظات</div>

              <c-text-field
                v-model="notes"
                hide-details
                placeholder="أدخل ملاحظات"
              ></c-text-field>
            </v-col>

            <v-col cols="12">
              <div class="text-h6 mb-1">التاريخ</div>

              <c-date-picker v-model="date"></c-date-picker>
            </v-col>
          </v-row>

          <div class="d-flex mt-3">
            <v-spacer></v-spacer>
            <c-btn class="me-2" @click="closeDialog"> الغاء </c-btn>

            <c-btn color="primary" type="submit" :loading="loading">
              حفظ التغييرات
            </c-btn>
          </div>
        </v-form>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script>
import { createHelpers } from 'vuex-map-fields'

const { mapFields: mapRepeat } = createHelpers({
  getterType: 'repeat/getField',
  mutationType: 'repeat/updateField'
})

export default {
  props: {
    value: { type: Boolean, default: false }
  },

  data() {
    return {
      loading: false
    }
  },

  computed: {
    ...mapRepeat([
      'repeatRecord.id',
      'repeatRecord.name',
      'repeatRecord.repeats',
      'repeatRecord.mark',
      'repeatRecord.notes',
      'repeatRecord.date',
      'repeatRecord'
    ]),

    editMode() {
      return this.repeatRecord.id > -1
    }
  },

  methods: {
    closeDialog() {
      this.$emit('input', false)
    },

    async submitForm() {
      this.loading = true

      if (this.editMode) {
        await this.$store.dispatch('repeat/update')
      } else {
        await this.$store.dispatch('repeat/create')
      }

      this.loading = false

      this.$emit('update')

      this.closeDialog()
    }
  }
}
</script>

