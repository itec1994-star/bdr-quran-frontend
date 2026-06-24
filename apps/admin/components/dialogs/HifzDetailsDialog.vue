<template>
  <v-dialog
    width="700"
    :loading="loading"
    :value="value"
    @input="$emit('input', false)"
  >
    <v-card>
      <v-card-text class="pa-6 px-md-12">
        <v-form @submit.prevent="submitForm">
          <div class="flex-between mb-6">
            <div class="text-h3 font-weight-medium">معلومات الانتاج</div>

            <close-btn @click="closeDialog" />
          </div>

          <v-row>
            <v-col cols="12" md="6">
              <div class="text-h6 mb-1">جديد الموعد</div>

              <c-text-field
                v-model="new_pages"
                hide-details
                placeholder="ادخل صفحات جديد الموعد"
              ></c-text-field>
            </v-col>

            <v-col cols="12" md="6" xl="4">
              <div class="subtitle-2 gray-700--text mb-1 required">
                اسم السورة
              </div>

              <surah-input v-model="name" />
            </v-col>

            <v-col cols="12" md="6">
              <div class="text-h6 mb-1">صفحات القديم</div>

              <c-text-field
                v-model="old_pages"
                hide-details
                placeholder="ادخل صفحات القديم"
              ></c-text-field>
            </v-col>

            <v-col cols="12" md="6">
              <div class="text-h6 mb-1">صفحات الربط</div>

              <c-text-field
                v-model="rabt_pages"
                hide-details
                placeholder="ادخل صفحات الربط"
              ></c-text-field>
            </v-col>

            <v-col cols="12" md="6">
              <div class="text-h6 mb-1">مواعيد الاونلاين</div>

              <c-text-field
                v-model="onlines"
                hide-details
                placeholder="ادخل مواعيد الاونلاين"
              ></c-text-field>
            </v-col>

            <v-col cols="12" md="6">
              <div class="text-h6 mb-1">التاريخ</div>

              <c-date-picker v-model="date"></c-date-picker>
            </v-col>

            <v-col cols="12">
              <div class="text-h6 mb-1">ملاحظات</div>

              <c-textarea v-model="details"></c-textarea>
            </v-col>
          </v-row>

          <div class="d-flex mt-6">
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

const { mapFields: mapHifz } = createHelpers({
  getterType: 'hifz/getField',
  mutationType: 'hifz/updateField'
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
    ...mapHifz([
      'hifzDetails.new_pages',
      'hifzDetails.old_pages',
      'hifzDetails.name',
      'hifzDetails.rabt_pages',
      'hifzDetails.onlines',
      'hifzDetails.date',
      'hifzDetails.details'
    ])
  },

  methods: {
    closeDialog() {
      this.$emit('input', false)
    },

    async submitForm() {
      this.loading = true

      await this.$store.dispatch('hifz/update')

      this.loading = false

      this.$emit('update')

      this.closeDialog()
    }
  }
}
</script>
