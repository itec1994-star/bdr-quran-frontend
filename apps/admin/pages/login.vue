<template>
  <v-card outlined class="elevation-24">
    <v-card-text>
      <!-- login header -->
      <div class="text-center mb-10">
        <div class="text-h1 mb-3">تسجيل الدخول</div>
        <div class="title gray-500--text">
          سجل الدخول لتتمكن من الدخول للوحة التحكم
        </div>
      </div>

      <validation-observer ref="form">
        <v-form @submit.prevent="submitForm">
          <!-- email field -->
          <div class="mb-4">
            <div class="text-h6 font-weight-medium mb-1">المجموعة</div>
            <validation-provider
              v-slot="{ errors }"
              name="اسم المجموعة"
              rules="required"
            >
              <v-autocomplete
                v-model="user.group"
                filled
                :items="groups"
                :error-messages="errors"
                prepend-inner-icon="mdi-account-group-outline"
                placeholder="ادخل اسم المجموعة"
                height="46"
              >
              </v-autocomplete>
            </validation-provider>
          </div>

          <div class="mb-4">
            <div class="text-h6 font-weight-medium mb-1">اسم المستخدم</div>
            <validation-provider
              v-slot="{ errors }"
              name="اسم المستخدم"
              rules="required"
            >
              <c-text-field
                v-model="user.username"
                :error-messages="errors"
                prepend-inner-icon="mdi-account-outline"
                placeholder="ادخل اسم المستخدم"
                height="46"
              >
              </c-text-field>
            </validation-provider>
          </div>

          <!-- password field -->
          <div class="mb-4">
            <div class="text-h6 font-weight-medium mb-1">كلمة المرور</div>
            <validation-provider
              v-slot="{ errors }"
              name="كلمة المرور"
              rules="required"
            >
              <c-text-field
                v-model="user.password"
                prepend-inner-icon="mdi-key-outline"
                :error-messages="errors"
                placeholder="ادخل كلمة المرور"
                type="password"
                height="46"
              >
              </c-text-field>
            </validation-provider>
          </div>

          <!-- actions button -->
          <div class="flex-center">
            <c-btn
              x-large
              color="primary"
              class="min-w-125px"
              :loading="loading"
              elevation="16"
              type="submit"
            >
              تسجيل الدخول
            </c-btn>
          </div>
        </v-form>
      </validation-observer>
    </v-card-text>
  </v-card>
</template>

<script>
import { ValidationObserver, ValidationProvider } from 'vee-validate'

export default {
  auth: false,

  components: {
    ValidationProvider,
    ValidationObserver
  },

  layout: 'AuthLayout',

  data: () => ({
    loading: false,

    user: {
      username: '',
      group: '',
      password: ''
    }
  }),

  async fetch() {
    this.loading = true

    await this.$store.dispatch('group/list')

    this.loading = false
  },

  head() {
    return {
      title: 'تسجيل الدخول'
    }
  },

  computed: {
    groups() {
      return this.$store.getters['group/groupsList']
    }
  },

  methods: {
    async submitForm() {
      if (!(await this.$refs.form.validate())) return

      this.loading = true

      try {
        const { token, user } = await this.$axios.$post(
          'admin/login',
          this.user
        )

        this.$axios.setToken(token, 'Bearer')

        const yearAfterToday = new Date()
        yearAfterToday.setFullYear(yearAfterToday.getFullYear() + 1)

        this.$cookies.set('__token__', token, {
          expires: yearAfterToday
        })

        this.$cookies.set('user', user, {
          expires: yearAfterToday
        })

        await this.$store.dispatch('authenticate', {
          redirect: this.$router.push
        })

        this.$router.push('/')

        this.loading = false
      } catch (error) {
        this.loading = false
      }
    }
  }
}
</script>

<style></style>
