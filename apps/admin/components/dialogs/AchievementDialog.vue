<template>
  <v-dialog
    width="500"
    :loading="loading"
    :value="value"
    @input="$emit('input', false)"
  >
    <v-card>
      <v-card-text class="pa-6 px-md-12">
        <validation-observer ref="form">
          <v-form @submit.prevent="submitForm">
            <div class="flex-between mb-6">
              <div class="text-h3 font-weight-medium">معلومات الانجاز</div>

              <close-btn @click="closeDialog" />
            </div>

            <!-- achievement name input | required -->
            <div class="text-h6 required mb-1">اسم الانجاز</div>

            <validation-provider
              v-slot="{ errors }"
              name="اسم المجموعة"
              rules="required"
            >
              <c-text-field
                v-model="name"
                :error-messages="errors"
                placeholder="ادخل اسم الانجاز"
              ></c-text-field>
            </validation-provider>

            <div class="text-h6 mb-1">نوع الانجاز</div>

            <v-select
              v-model="type"
              :items="$achievementTypes"
              placeholder="اختر نوع الانجاز"
              filled
            >
              <template #item="{ item }">
                <c-chip  :light="false" :color="item">{{ item }}</c-chip>
              </template>

              <template #selection="{ item }">
                <c-chip  :light="false" :color="item">{{ item }}</c-chip>
              </template>
            </v-select>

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

const { mapFields: mapAchievement } = createHelpers({
  getterType: 'achievement/getField',
  mutationType: 'achievement/updateField'
})

export default {
  components: {
    ValidationObserver,
    ValidationProvider
  },

  props: {
    value: { type: Boolean, default: false }
  },

  data() {
    return {
      loading: false
    }
  },

  async fetch() {
    if (this.editMode) await this.$store.dispatch('achievement/get')
    else this.$store.commit('achievement/RESET_ACHIEVEMENT')
  },

  computed: {
    ...mapAchievement([
      'achievement.id',
      'achievement.name',
      'achievement.type'
    ]),

    editMode() {
      return !!this.id
    }
  },

  methods: {
    closeDialog() {
      this.$emit('input', false)
    },

    async submitForm() {
      if (!(await this.$refs.form.validate())) return

      this.loading = true

      const submitfunction = this.editMode
        ? this.updateAchievement
        : this.createAchievement

      submitfunction()
        .then(() => {
          this.closeDialog()
        })
        .finally(() => {
          this.loading = false
        })
    },

    async updateAchievement() {
      await this.$store.dispatch('achievement/update')
    },

    async createAchievement() {
      await this.$store.dispatch('achievement/create')
    }
  }
}
</script>

