<template>
  <div class="bg-white rounded-xl shadow-lg p-6 mb-4">
    <div class="text-xl font-bold text-slate-800 mb-4">
      استرداد النقاط
    </div>

    <!-- Current Balance Display -->
    <div class="bg-warning-light rounded-lg p-4 mb-4 text-center">
      <div class="text-sm text-slate-600 mb-1">الرصيد الحالي</div>
      <div class="text-4xl font-extrabold text-warning">
        {{ currentCoins || 0 }}
      </div>
      <div class="text-slate-600 font-medium">نقطة</div>
    </div>

    <!-- Redeem Form -->
    <validation-observer ref="redeemForm">
      <div class="mb-4">
        <label class="text-slate-600 font-medium mb-2 block required">
          عدد النقاط المراد استردادها
        </label>
        <validation-provider
          v-slot="{ errors }"
          name="النقاط"
          rules="required|positive|min:1"
        >
          <tailwind-input
            v-model.number="form.coins"
            type="number"
            placeholder="أدخل عدد النقاط"
            :errors="errors"
          />
        </validation-provider>
        <div
          v-if="form.coins > currentCoins"
          class="text-error text-sm mt-1"
        >
          عدد النقاط المطلوب أكبر من الرصيد المتاح
        </div>
      </div>

      <div class="mb-4">
        <label class="text-slate-600 font-medium mb-2 block">
          الوصف (اختياري)
        </label>
        <validation-provider
          v-slot="{ errors }"
          name="الوصف"
          rules="max:500"
        >
          <tailwind-textarea
            v-model="form.description"
            placeholder="أدخل وصف الاسترداد (اختياري)"
            :errors="errors"
          />
        </validation-provider>
        <div class="text-xs text-slate-500 mt-1">
          {{ form.description?.length || 0 }} / 500 حرف
        </div>
      </div>

      <div class="mb-4">
        <label class="text-slate-600 font-medium mb-2 block required">
          التاريخ
        </label>
        <validation-provider
          v-slot="{ errors }"
          name="التاريخ"
          rules="required"
        >
          <tailwind-input
            v-model="form.date"
            type="date"
            placeholder="اختر التاريخ"
            :errors="errors"
          />
        </validation-provider>
      </div>

      <button
        class="w-full bg-warning text-white font-bold py-3 rounded-lg shadow-lg hover:bg-opacity-90 transition-all disabled:bg-gray-400 disabled:cursor-not-allowed"
        :disabled="loading || !canSubmit"
        @click.prevent="openConfirmation"
      >
        <span v-if="!loading">استرداد النقاط</span>
        <span v-else>جاري الاسترداد...</span>
      </button>
    </validation-observer>

    <!-- Confirmation Modal -->
    <tailwind-modal v-model="showConfirmation">
      <div class="text-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="1.5"
          stroke="currentColor"
          class="w-20 h-20 text-warning mx-auto mb-4"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
          />
        </svg>

        <h3 class="text-xl font-bold text-slate-800 mb-4">
          تأكيد استرداد النقاط
        </h3>

        <div class="bg-slate-100 rounded-lg p-4 mb-4 text-right">
          <div class="flex justify-between mb-2">
            <span class="text-slate-600">عدد النقاط المراد استردادها:</span>
            <span class="font-bold text-warning">
              {{ form.coins }}
            </span>
          </div>
          <div class="flex justify-between mb-2">
            <span class="text-slate-600">الرصيد الحالي:</span>
            <span class="font-bold">{{ currentCoins || 0 }}</span>
          </div>
          <div class="flex justify-between mb-2">
            <span class="text-slate-600">الرصيد بعد الاسترداد:</span>
            <span class="font-bold text-primary">
              {{ remainingBalance }}
            </span>
          </div>
          <div v-if="form.description" class="mt-3 pt-3 border-t">
            <div class="text-slate-600 mb-1">الوصف:</div>
            <div class="text-sm text-slate-700">
              {{ form.description }}
            </div>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <button
            class="bg-slate-200 text-slate-600 font-bold py-2 rounded-lg hover:bg-slate-300 transition-all"
            @click="showConfirmation = false"
          >
            إلغاء
          </button>
          <button
            class="bg-warning text-white font-bold py-2 rounded-lg hover:bg-opacity-90 transition-all disabled:bg-gray-400"
            :disabled="loading"
            @click="submit"
          >
            <span v-if="!loading">تأكيد</span>
            <span v-else>جاري الاسترداد...</span>
          </button>
        </div>
      </div>
    </tailwind-modal>
  </div>
</template>

<script>
import { ValidationObserver, ValidationProvider } from 'vee-validate';
import { getTodayDate } from '~/utils/profile';

export default {
  name: 'RedeemCoinsSection',

  components: {
    ValidationObserver,
    ValidationProvider,
  },

  props: {
    studentId: {
      type: [String, Number],
      required: true,
    },
    currentCoins: {
      type: Number,
      default: 0,
    },
  },

  data() {
    return {
      loading: false,
      showConfirmation: false,
      form: {
        coins: null,
        description: '',
        date: getTodayDate(),
      },
    };
  },

  computed: {
    remainingBalance() {
      const coins = Number(this.form.coins) || 0;
      const currentBalance = Number(this.currentCoins) || 0;
      return Math.max(0, currentBalance - coins);
    },

    canSubmit() {
      const coins = Number(this.form.coins);
      const currentBalance = Number(this.currentCoins) || 0;

      return (
        coins > 0 &&
        coins <= currentBalance &&
        this.form.date &&
        (!this.form.description || this.form.description.length <= 500)
      );
    },
  },

  methods: {
    async openConfirmation() {
      const isValid = await this.$refs.redeemForm.validate();
      if (!isValid) {
        return;
      }

      if (this.form.coins > this.currentCoins) {
        this.$store.commit(
          'SHOW_ERROR_MESSAGE',
          'عدد النقاط المطلوب أكبر من الرصيد المتاح'
        );
        return;
      }

      this.showConfirmation = true;
    },

    async submit() {
      this.loading = true;

      try {
        const requestBody = {
          coins: Number(this.form.coins),
          date: this.form.date,
        };

        if (this.form.description && this.form.description.trim()) {
          requestBody.description = this.form.description.trim();
        }

        await this.$axios.$post(
          `/students/${this.studentId}/redeem-coins`,
          requestBody
        );

        this.$store.commit(
          'SHOW_SUCCESS_MESSAGE',
          `تم استرداد ${this.form.coins} نقطة بنجاح. الرصيد الجديد: ${this.remainingBalance}`
        );

        this.showConfirmation = false;
        this.resetForm();
        this.$emit('success');
      } catch (error) {
        console.error('Error redeeming coins:', error);

        const status = error.response?.status;
        if (status === 403) {
          this.$store.commit(
            'SHOW_ERROR_MESSAGE',
            'ليس لديك صلاحية لاسترداد النقاط لهذا الطالب'
          );
        } else if (status === 422) {
          const errorData = error.response?.data;
          if (errorData?.message?.includes('insufficient')) {
            this.$store.commit(
              'SHOW_ERROR_MESSAGE',
              'الرصيد غير كافٍ لإتمام عملية الاسترداد'
            );
          }
        }
      } finally {
        this.loading = false;
      }
    },

    resetForm() {
      this.form = {
        coins: null,
        description: '',
        date: getTodayDate(),
      };

      this.$nextTick(() => {
        if (this.$refs.redeemForm) {
          this.$refs.redeemForm.reset();
        }
      });
    },
  },
};
</script>

