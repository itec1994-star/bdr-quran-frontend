<template>
  <v-card>
    <v-card-title class="lighten py-4">
      <v-icon class="me-4 text-h1" color="primary">
        mdi-cog-outline
      </v-icon>
      <div class="text-h4 font-weight-bold">إعدادات التكرار</div>
    </v-card-title>

    <v-card-text class="pt-6">
      <v-form ref="form" lazy-validation>
        <v-row>
          <v-col cols="12" md="6">
            <v-text-field
              v-model.number="form.threshold_repeats"
              type="number"
              min="0"
              label="عدد التكرارات قبل تفعيل التقييد"
              outlined
              dense
            />
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field
              v-model.number="form.period_days"
              type="number"
              min="0"
              label="مدة التقييد (بالأيام)"
              outlined
              dense
            />
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field
              v-model.number="form.restricted_coins_per_repeat"
              type="number"
              label="عدد الكوينز لكل تكرار في فترة التقييد"
              outlined
              dense
            />
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field
              v-model.number="form.restricted_xp_per_repeat"
              type="number"
              label="عدد نقاط الخبرة لكل تكرار في فترة التقييد"
              outlined
              dense
            />
          </v-col>
        </v-row>

        <v-btn
          color="primary"
          :loading="saving"
          class="mt-4"
          @click="save"
        >
          حفظ الإعدادات
        </v-btn>
      </v-form>
    </v-card-text>
  </v-card>
</template>

<script>
export default {
  data() {
    return {
      loading: false,
      saving: false,
      form: {
        threshold_repeats: 50,
        period_days: 7,
        restricted_coins_per_repeat: 1,
        restricted_xp_per_repeat: 1
      }
    }
  },

  async fetch() {
    this.loading = true

    try {
      const data = await this.$axios.$get('/repeat-settings')

      this.form.threshold_repeats = data.threshold_repeats
      this.form.period_days = data.period_days
      this.form.restricted_coins_per_repeat =
        data.restricted_coins_per_repeat
      this.form.restricted_xp_per_repeat = data.restricted_xp_per_repeat
    } catch (e) {}

    this.loading = false
  },

  head() {
    return {
      title: 'إعدادات التكرار'
    }
  },

  methods: {
    async save() {
      this.saving = true

      try {
        await this.$axios.$put('/repeat-settings', this.form)

        this.$store.commit('SHOW_SUCCESS_MESSAGE', 'تم حفظ الإعدادات بنجاح', {
          root: true
        })
      } catch (e) {
        this.$store.commit('SHOW_ERROR_MESSAGE', 'حدث خطأ أثناء الحفظ', {
          root: true
        })
      }

      this.saving = false
    }
  }
}
</script>

