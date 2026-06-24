<template>
  <div class="min-h-screen bg-slate-50 p-4 md:p-8">
    <div class="max-w-3xl mx-auto">
      <h1 class="text-3xl font-bold text-slate-800 mb-8 text-center">
        إدارة النقاط المركزية
      </h1>

      <div class="bg-white rounded-xl shadow-lg p-6 mb-6">
        <validation-observer ref="formObserver">
          <!-- Group Selection -->
          <div class="mb-6">
            <label class="text-slate-600 font-medium mb-2 block required">
              المجموعة
            </label>
            <validation-provider
              v-slot="{ errors }"
              name="المجموعة"
              rules="required"
            >
              <tailwind-select
                v-model="selectedGroup"
                :options="groups"
                placeholder="اختر المجموعة"
                label="slug"
                :reduce="(group) => group.name"
                @input="onGroupChange"
              />
              <div v-if="errors[0]" class="text-error text-sm mt-1">
                {{ errors[0] }}
              </div>
            </validation-provider>
          </div>

          <!-- Student Selection -->
          <div class="mb-6">
            <label class="text-slate-600 font-medium mb-2 block required">
              الطالب
            </label>
            <validation-provider
              v-slot="{ errors }"
              name="الطالب"
              rules="required"
            >
              <tailwind-select
                v-model="selectedStudent"
                :options="studentOptions"
                placeholder="اختر الطالب"
                label="name"
                :disabled="!selectedGroup"
                @input="onStudentChange"
              />
              <div v-if="errors[0]" class="text-error text-sm mt-1">
                {{ errors[0] }}
              </div>
            </validation-provider>
          </div>

          <!-- Student Details (Points) -->
          <transition name="fade">
            <div
              v-if="selectedStudentDetails"
              class="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-100 flex items-center justify-between"
            >
              <div>
                <div class="text-blue-800 font-bold mb-1">
                  النقاط الحالية للطالب
                </div>
                <div class="text-blue-600 text-sm">
                  {{ selectedStudent?.name }}
                </div>
              </div>
              <div class="text-2xl font-bold text-blue-700">
                {{ selectedStudentDetails.coins }}
                <span class="text-sm font-normal text-blue-600">نقطة</span>
              </div>
            </div>
          </transition>

          <!-- Action Type Selection -->
          <div class="mb-6">
            <label class="text-slate-600 font-medium mb-2 block required">
              نوع العملية
            </label>
            <div class="flex gap-4">
              <label
                class="flex-1 cursor-pointer rounded-lg border-2 p-4 text-center transition-all"
                :class="
                  action === 'add'
                    ? 'border-success bg-success-light text-success font-bold'
                    : 'border-slate-200 hover:border-success-light'
                "
              >
                <input
                  type="radio"
                  v-model="action"
                  value="add"
                  class="hidden"
                />
                منح نقاط (+)
              </label>
              <label
                class="flex-1 cursor-pointer rounded-lg border-2 p-4 text-center transition-all"
                :class="
                  action === 'minus'
                    ? 'border-warning bg-warning-light text-warning font-bold'
                    : 'border-slate-200 hover:border-warning-light'
                "
              >
                <input
                  type="radio"
                  v-model="action"
                  value="minus"
                  class="hidden"
                />
                خصم نقاط (-)
              </label>
            </div>
          </div>

          <!-- Points Input -->
          <div class="mb-6">
            <label class="text-slate-600 font-medium mb-2 block required">
              عدد النقاط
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

          <!-- Description Input -->
          <div class="mb-6">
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
                placeholder="أدخل وصفاً للعملية (اختياري)"
                :errors="errors"
              />
            </validation-provider>
            <div class="text-xs text-slate-500 mt-1">
              {{ form.description?.length || 0 }} / 500 حرف
            </div>
          </div>

          <!-- Date Input -->
          <div class="mb-8">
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
                :errors="errors"
              />
            </validation-provider>
          </div>

          <!-- Submit Button -->
          <button
            class="w-full font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all disabled:bg-gray-400 disabled:cursor-not-allowed text-white text-lg"
            :class="action === 'add' ? 'bg-success' : 'bg-warning'"
            :disabled="loading || !canSubmit"
            @click.prevent="openConfirmation"
          >
            <span v-if="!loading">
              {{ action === 'add' ? 'إرسال النقاط' : 'خصم النقاط' }}
            </span>
            <span v-else>جاري التنفيذ...</span>
          </button>
        </validation-observer>
      </div>
    </div>

    <!-- Confirmation Modal -->
    <tailwind-modal v-model="showConfirmation">
      <div class="text-center">
        <svg
          v-if="action === 'add'"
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
        <svg
          v-else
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
          {{ action === 'add' ? 'تأكيد منح النقاط' : 'تأكيد خصم النقاط' }}
        </h3>

        <div class="bg-slate-100 rounded-lg p-4 mb-6 text-right">
          <div class="flex justify-between mb-2">
            <span class="text-slate-600">الطالب:</span>
            <span class="font-bold">{{ selectedStudent?.name }}</span>
          </div>
          <div class="flex justify-between mb-2">
            <span class="text-slate-600">العملية:</span>
            <span
              class="font-bold"
              :class="action === 'add' ? 'text-success' : 'text-warning'"
            >
              {{ action === 'add' ? 'منح (+)' : 'خصم (-)' }}
            </span>
          </div>
          <div class="flex justify-between mb-2">
            <span class="text-slate-600">عدد النقاط:</span>
            <span class="font-bold">{{ form.coins }}</span>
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
            class="bg-slate-200 text-slate-600 font-bold py-3 rounded-lg hover:bg-slate-300 transition-all"
            @click="showConfirmation = false"
          >
            إلغاء
          </button>
          <button
            class="font-bold py-3 rounded-lg text-white hover:bg-opacity-90 transition-all"
            :class="action === 'add' ? 'bg-success' : 'bg-warning'"
            :disabled="loading"
            @click="submit"
          >
            <span v-if="!loading">تأكيد العملية</span>
            <span v-else>جاري التنفيذ...</span>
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
  name: 'PointsManagement',

  components: {
    ValidationObserver,
    ValidationProvider,
  },

  data() {
    return {
      loading: false,
      loadingStudents: false,
      showConfirmation: false,
      selectedGroup: null,
      selectedStudent: null,
      selectedStudentDetails: null,
      action: 'add',
      form: {
        coins: null,
        description: '',
        date: getTodayDate(),
      },
    };
  },

  computed: {
    groups() {
      return this.$store.state.group.groups;
    },

    studentOptions() {
      return this.$store.state.student.studentsLookup;
    },

    canSubmit() {
      const coins = Number(this.form.coins);
      return (
        this.selectedGroup &&
        this.selectedStudent &&
        coins > 0 &&
        this.form.date &&
        (!this.form.description || this.form.description.length <= 500)
      );
    },
  },

  async fetch() {
    if (!this.$store.getters['hasPermission']('access_points_management')) {
      this.$router.push('/');
      return;
    }

    await this.$store.dispatch('group/list');
  },

  methods: {
    async onGroupChange(group) {
      this.selectedStudent = null;
      this.selectedStudentDetails = null;

      // If group is passed (from @input event), use it. Otherwise use this.selectedGroup (fallback)
      const groupName = group || this.selectedGroup;

      if (!groupName) return;

      this.loadingStudents = true;
      try {
        await this.$store.dispatch('student/lookup', groupName);
      } catch (error) {
        console.error('Error fetching students:', error);
        this.$store.commit(
          'SHOW_ERROR_MESSAGE',
          'حدث خطأ أثناء تحميل قائمة الطلاب'
        );
      } finally {
        this.loadingStudents = false;
      }
    },

    async onStudentChange() {
      this.selectedStudentDetails = null;

      if (this.selectedStudent) {
        try {
          this.selectedStudentDetails = await this.$axios.$get(
            `/students/${this.selectedStudent.id}`
          );
        } catch (e) {
          console.error(e);
        }
      }
    },

    async openConfirmation() {
      const isValid = await this.$refs.formObserver.validate();
      if (!isValid) return;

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

        const endpoint =
          this.action === 'add' ? 'grant-bonus-coins' : 'redeem-coins';

        await this.$axios.$post(
          `/students/${this.selectedStudent.id}/${endpoint}`,
          requestBody
        );

        const actionText = this.action === 'add' ? 'منح' : 'خصم';
        this.$store.commit(
          'SHOW_SUCCESS_MESSAGE',
          `تم ${actionText} ${this.form.coins} نقطة للطالب ${this.selectedStudent.name} بنجاح`
        );

        this.showConfirmation = false;
        this.resetForm();
      } catch (error) {
        console.error('Error submitting points:', error);

        const status = error.response?.status;
        const errorData = error.response?.data;

        if (status === 403) {
          this.$store.commit(
            'SHOW_ERROR_MESSAGE',
            'ليس لديك صلاحية للقيام بهذه العملية'
          );
        } else if (status === 422) {
          if (errorData?.message?.includes('insufficient')) {
            this.$store.commit(
              'SHOW_ERROR_MESSAGE',
              'الرصيد غير كافٍ لإتمام عملية الخصم'
            );
          } else {
            this.$store.commit(
              'SHOW_ERROR_MESSAGE',
              errorData?.message || 'حدث خطأ في البيانات المدخلة'
            );
          }
        } else {
          this.$store.commit('SHOW_ERROR_MESSAGE', 'حدث خطأ غير متوقع');
        }
      } finally {
        this.loading = false;
      }
    },

    resetForm() {
      this.form.coins = null;
      this.form.description = '';
      this.form.date = getTodayDate();

      // We keep the selected group and student for easier multiple entries
      // But we reset the validation state
      this.$nextTick(() => {
        if (this.$refs.formObserver) {
          this.$refs.formObserver.reset();
        }
      });
      
      // Refresh student details to show updated points
      if (this.selectedStudent) {
        this.onStudentChange();
      }
    },
  },
};
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter,
.fade-leave-to {
  opacity: 0;
}
</style>
