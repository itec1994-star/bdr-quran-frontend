<template>
  <div class="bg-white rounded-xl shadow-lg p-6 mb-4">
    <div class="text-xl font-bold text-slate-800 mb-4">
      منح مكافأة
    </div>

    <!-- Current Balance Display -->
    <div class="bg-success-light rounded-lg p-4 mb-4 text-center">
      <div class="text-sm text-slate-600 mb-1">الرصيد الحالي</div>
      <div class="text-4xl font-extrabold text-success">
        {{ currentCoins || 0 }}
      </div>
      <div class="text-slate-600 font-medium">نقطة</div>
    </div>

    <!-- Grant Bonus Form -->
    <validation-observer ref="grantBonusForm">
      <div class="mb-4">
        <label class="text-slate-600 font-medium mb-2 block required">
          عدد النقاط المراد منحها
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
            placeholder="أدخل وصف المكافأة (اختياري)"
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
        class="w-full bg-success text-white font-bold py-3 rounded-lg shadow-lg hover:bg-opacity-90 transition-all disabled:bg-gray-400 disabled:cursor-not-allowed"
        :disabled="loading || !canSubmit"
        @click.prevent="openConfirmation"
      >
        <span v-if="!loading">منح المكافأة</span>
        <span v-else>جاري المنح...</span>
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
          class="w-20 h-20 text-success mx-auto mb-4"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>

        <h3 class="text-xl font-bold text-slate-800 mb-4">
          تأكيد منح المكافأة
        </h3>

        <div class="bg-slate-100 rounded-lg p-4 mb-4 text-right">
          <div class="flex justify-between mb-2">
            <span class="text-slate-600">عدد النقاط المراد منحها:</span>
            <span class="font-bold text-success">
              {{ form.coins }}
            </span>
          </div>
          <div class="flex justify-between mb-2">
            <span class="text-slate-600">الرصيد الحالي:</span>
            <span class="font-bold">{{ currentCoins || 0 }}</span>
          </div>
          <div class="flex justify-between mb-2">
            <span class="text-slate-600">الرصيد بعد المنح:</span>
            <span class="font-bold text-success">
              {{ newBalance }}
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
            class="bg-success text-white font-bold py-2 rounded-lg hover:bg-opacity-90 transition-all disabled:bg-gray-400"
            :disabled="loading"
            @click="submit"
          >
            <span v-if="!loading">تأكيد</span>
            <span v-else>جاري المنح...</span>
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
  name: 'GrantBonusSection',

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
    newBalance() {
      const coins = Number(this.form.coins) || 0;
      const currentBalance = Number(this.currentCoins) || 0;
      return currentBalance + coins;
    },

    canSubmit() {
      const coins = Number(this.form.coins);
      return (
        coins > 0 &&
        this.form.date &&
        (!this.form.description || this.form.description.length <= 500)
      );
    },
  },

  methods: {
    async openConfirmation() {
      const isValid = await this.$refs.grantBonusForm.validate();
      if (!isValid) {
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
          `/students/${this.studentId}/grant-bonus-coins`,
          requestBody
        );

        this.$store.commit(
          'SHOW_SUCCESS_MESSAGE',
          `تم منح ${this.form.coins} نقطة بنجاح. الرصيد الجديد: ${this.newBalance}`
        );

        this.showConfirmation = false;
        this.resetForm();
        this.$emit('success');
      } catch (error) {
        console.error('Error granting bonus coins:', error);

        const status = error.response?.status;
        if (status === 403) {
          this.$store.commit(
            'SHOW_ERROR_MESSAGE',
            'ليس لديك صلاحية لمنح النقاط لهذا الطالب'
          );
        } else if (status === 422) {
          const errorData = error.response?.data;
          this.$store.commit(
            'SHOW_ERROR_MESSAGE',
            errorData?.message || 'حدث خطأ أثناء منح النقاط'
          );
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
        if (this.$refs.grantBonusForm) {
          this.$refs.grantBonusForm.reset();
        }
      });
    },
  },
};
</script>

