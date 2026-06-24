<template>
  <v-dialog
    width="450"
    :loading="loading"
    :value="value"
    @input="$emit('input', false)"
  >
    <v-card>
      <v-card-text class="pa-6">
        <validation-observer ref="form">
          <v-form @submit.prevent="submitForm">
            <div class="flex-between mb-6">
              <div class="text-h3 font-weight-medium">إضافة تيكت</div>

              <close-btn @click="closeDialog" />
            </div>

            <div class="text-h6 required">قيمة التيكت</div>

            <div class="text-sm gray-600--text mb-1">
              ممكن ان تكون موجبة أو سالبة
            </div>

            <validation-provider
              v-slot="{ errors }"
              name="القيمة"
              rules="required"
            >
              <c-text-field
                v-model.number="ticket.tickets"
                type="number"
                :error-messages="errors"
                placeholder="ادخل قيمة التيكت"
              ></c-text-field>
            </validation-provider>

            <div class="text-h6 required">نوع التيكيت</div>

            <div class="text-sm gray-600--text mb-1">
              بحال كانت شراء يرجى ادخال القيمة سالبة
            </div>

            <v-select v-model="ticket.category" filled :items="categories" />

            <div class="text-h6 mb-1">ملاحظات</div>

            <c-text-field
              v-model="ticket.details"
              placeholder="ادخل الملاحظات"
            />

            <div class="text-h6 required mb-1">التاريخ</div>

            <validation-provider
              v-slot="{ errors }"
              name="التاريخ"
              rules="required"
            >
              <c-date-picker
                v-model="ticket.date"
                :error-messages="errors"
                :hide-details="false"
                :clearable="false"
              />
            </validation-provider>

            <div class="d-flex mt-8">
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

export default {
  components: {
    ValidationObserver,
    ValidationProvider
  },

  props: {
    value: { type: Boolean, default: false },
    studentId: { type: Number, default: null },
    ticketId: { type: Number, default: null }
  },

  data: () => ({
    loading: false,

    categories: [
      { text: 'تخصيص', value: 'custom' },
      { text: 'شراء', value: 'spend' }
    ],

    ticket: {
      tickets: 0,
      category: 'custom',
      date: new Date().toISOString().slice(0, 10)
    }
  }),

  async fetch() {
    if (this.ticketId) {
      this.loading = true

      this.ticket = await this.$store.dispatch(
        'truth-tickets/get',
        this.ticketId
      )

      this.loading = false
    } else {
      this.ticket = {
        tickets: 0,
        category: 'custom',
        date: new Date().toISOString().slice(0, 10)
      }
    }
  },

  created() {
    this.ticket = {
      tickets: 0,
      date: new Date().toISOString().slice(0, 10)
    }
  },

  methods: {
    closeDialog() {
      this.$emit('input', false)
    },

    async submitForm() {
      if (!(await this.$refs.form.validate())) return

      this.loading = true

      this.ticketId ? await this.updateTicket() : await this.createTicket()

      this.loading = false

      this.closeDialog()
    },

    async createTicket() {
      await this.$store.dispatch('truth-tickets/create', {
        studentId: this.studentId,
        ticket: this.ticket
      })
    },

    async updateTicket() {
      await this.$store.dispatch('truth-tickets/update', this.ticket)
    }
  }
}
</script>
