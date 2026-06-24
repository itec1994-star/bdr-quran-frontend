<template>
  <div class="py-6">
    <div v-if="loading" class="container">
      <misc-card-placeholder />
    </div>

    <template v-else>
      <tailwind-wizard :tabs="tabs" :active-tab="activeTab" />

      <tailwind-warning-alert v-if="editMode" class="mx-6">
        للأسف: تعديل البرنامج غير متاح <br />

        يمكنك حذف البرنامج وإضافة برنامج جديد
      </tailwind-warning-alert>

      <tailwind-error-alert v-if="!date" class="mx-6">
        يرجى تعبئة حقل التاريخ
      </tailwind-error-alert>

      <div class="container">
        <validation-observer ref="form">
          <div v-if="activeTab === 0">
            <div class="bg-white rounded shadow-lg p-4">
              <label class="text-slate-600 required mb-1">التاريخ</label>

              <validation-provider name="التاريخ" rules="required">
                <no-ssr>
                  <date-picker
                    v-model="date"
                    value-type="format"
                    :disabled-date="disabledDate"
                  />
                </no-ssr>
              </validation-provider>
            </div>

            <hr class="border-t-2 border-dashed my-4" />

            <div class="flex items-center gap-x-2 mb-2">
              <img
                class="h-[35px] w-[35px] object-contain"
                src="~/assets/images/truth/tarteel.png"
              />

              <div class="text-lg text-slate-800 font-bold">
                مسابقة التلاوة المجودة
              </div>
            </div>

            <div class="bg-white rounded shadow-lg p-4">
              <label class="text-slate-600 mb-1">عدد الصفحات</label>

              <tailwind-input
                v-model.number="tarteel_pages"
                type="number"
                placeholder="ادخل صفحات التلاوة المجودة"
                dense
              />

              <tailwind-alert class="text-sm">
                يجب أن يتم تسجيل التلاوة بريكورد وارساله الى الاستاذ المسؤول كي
                يتم احتساب النقاط
              </tailwind-alert>
            </div>

            <hr class="border-t-2 border-dashed my-4" />

            <div class="flex items-center gap-x-2 mb-2">
              <img
                class="h-[35px] w-[35px] object-contain"
                src="~/assets/images/truth/quran.png"
              />

              <div class="text-lg text-slate-800 font-bold">مسابقة التحضير</div>
            </div>

            <div class="bg-white rounded shadow-lg p-4 mb-2">
              <div class="flex gap-x-1">
                <label class="text-slate-600 mb-1">الوقت: </label>

                <misc-time-to-text no-color :time="prep_time" />
              </div>

              <tailwind-range-input
                v-model.number="prep_time"
                :max="4"
                :step="0.25"
              />
            </div>

            <transition-group name="fade">
              <template v-if="prep_time">
                <tailwind-collapse key="1" title="القديم والجديد">
                  <truth-prep-hifz-records :disabled="!$canAddRecord()" />
                </tailwind-collapse>

                <tailwind-collapse key="2" title="التكرار">
                  <truth-prep-repeat-records :repeats="repeats" :disabled="!$canAddRecord()" />
                </tailwind-collapse>
              </template>
            </transition-group>

            <hr class="border-t-2 border-dashed my-4" />

            <div class="flex items-center gap-x-2 mb-2">
              <img
                class="h-[35px] w-[35px] object-contain"
                src="~/assets/images/truth/praying.png"
              />

              <div class="text-lg text-slate-800 font-bold">
                مسابقة الصلاة القرآنية
              </div>
            </div>

            <div class="bg-white rounded shadow-lg p-4 mb-2">
              <div class="flex gap-x-1">
                <label class="text-slate-600 mb-1">الركعات: </label>

                <div class="div">{{ quranic_prayer_r_number }} ركعة</div>
              </div>

              <tailwind-range-input
                v-model.number="quranic_prayer_r_number"
                :max="60"
                :step="2"
              />

              <transition-group name="fade">
                <template v-if="quranic_prayer_r_number">
                  <truth-quranic-prayer-repeat-switch key="with-repeats" />

                  <div v-if="quranic_prayer_pages >= 0" key="no-repeats">
                    <div class="text-slate-600 mb-1">ادخل عدد الصفحات</div>

                    <tailwind-input
                      v-model.number="quranic_prayer_pages"
                      dense
                      type="number"
                      placeholder="ادخل عدد الصفحات"
                    />
                  </div>

                  <truth-quranic-prayer-repeat-records
                    v-else
                    key="repeats"
                    :repeats="repeats"
                  />
                </template>
              </transition-group>
            </div>

            <hr class="border-t-2 border-dashed my-4" />

            <div class="flex items-center gap-x-2 mb-2">
              <img
                class="h-[35px] w-[35px] object-contain"
                src="~/assets/images/truth/online.png"
              />

              <div class="text-lg text-slate-800 font-bold">
                مسابقة الاونلاين
              </div>
            </div>

            <div class="bg-white rounded shadow-lg p-4">
              <tailwind-switch v-model="online_ini">
                هل سمعت اونلاين؟
              </tailwind-switch>

              <transition name="fade">
                <tailwind-alert v-if="online_ini" class="mt-2">
                  <div class="text-sm">
                    يرجى تذكير الاستاذ المسمع بتسجيل سورك التي سمعتها
                  </div>
                </tailwind-alert>
              </transition>
            </div>
          </div>

          <div v-else-if="activeTab === 1">
            <div class="flex items-center gap-x-2 mb-2">
              <img
                class="h-[35px] w-[35px] object-contain"
                src="~/assets/images/truth/situations.png"
              />

              <div class="text-lg text-slate-800 font-bold">
                مسابقة المعاملات
              </div>
            </div>

            <truth-situation-records />

            <hr class="border-t-2 border-dashed my-4" />

            <div class="flex items-center gap-x-2 mb-2">
              <img
                class="h-[35px] w-[35px] object-contain"
                src="~/assets/images/truth/timer.png"
              />

              <div class="text-lg text-slate-800 font-bold">الوقت الضائع</div>
            </div>

            <truth-lost-time />
          </div>

          <div v-else>
            <div class="flex items-center gap-x-2 mb-2">
              <img
                class="h-[35px] w-[35px] object-contain"
                src="~/assets/images/truth/program.png"
              />

              <div class="text-lg text-slate-800 font-bold">البرنامج</div>
            </div>
            <truth-program />
          </div>

          <div class="flex justify-end gap-x-2 mt-6">
            <button
              class="bg-slate-200 text-slate-500 px-4 py-2 rounded"
              @click="$router.push(`/profile/${user.id}/truth`)"
            >
              الغاء
            </button>

            <div class="flex-grow"></div>

            <button
              v-if="activeTab > 0"
              class="bg-slate-200 text-slate-500 px-4 py-2 rounded"
              @click="prevTab"
            >
              السابق
            </button>

            <button
              v-if="activeTab < 2"
              class="btn px-8 min-h-[40px] h-[40px] py-0 btn-primary"
              @click="nextTab"
            >
              التالي
            </button>

            <button
              v-else-if="!editMode"
              class="btn px-8 min-h-[40px] h-[40px] py-0 btn-primary"
              @click="submitForm"
            >
              <span v-if="submitLoading" class="loading loading-spinner"></span>

              <template v-else> حفظ التغييرات </template>
            </button>
          </div>
        </validation-observer>
      </div>
    </template>
  </div>
</template>

<script>
import { createHelpers } from "vuex-map-fields";
import { ValidationObserver, ValidationProvider } from "vee-validate";

// two way binding for vuex data
const { mapFields: mapTruth } = createHelpers({
  getterType: "truth/getField",
  mutationType: "truth/updateField",
});

export default {
  components: { ValidationObserver, ValidationProvider },

  data: () => ({
    loading: false,
    submitLoading: false,
    activeTab: 0,

    repeats: [],

    tabs: ["القرآن", "المعاملات والوقت", "البرنامج"],
  }),

  async fetch() {
    this.id = this.$route.params.truth_id;
    this.userId = this.$route.params.id;

    this.$store.commit("truth/RESET_TRUTH");

    this.loading = true;

    this.repeats = await this.$axios.$get(`students/${this.userId}/repeats`);

    if (this.editMode) {
      await this.$store.dispatch("truth/get", this.id);
    }

    this.student_id = this.user.id;

    this.loading = false;
  },

  computed: {
    user() {
      return this.$store.state.user || {};
    },

    editMode() {
      return this.id !== "create";
    },

    selectedGroupStartDay() {
      return this.$store.getters["group/selectedGroup"]?.start_day;
    },

    ...mapTruth([
      "truth.student_id",
      "truth.date",
      "truth.tarteel_pages",
      "truth.prep_time",
      "truth.quranic_prayer_r_number",
      "truth.quranic_prayer_pages",
      "truth.online_ini",
    ]),
  },

  methods: {
    disabledDate(date) {
      return false;
      // const day = date.getDay();

      // // disable sun, tue, thur if start = sun
      // if (this.selectedGroupStartDay === 7) return [0, 2, 4].includes(day);
      // // disable sat, mon, wed if start = sat
      // else if (this.selectedGroupStartDay === 6) return [6, 1, 3].includes(day);
    },

    async nextTab() {
      if (!(await this.$refs.form.validate())) return;

      this.activeTab++;
    },

    async prevTab() {
      if (!(await this.$refs.form.validate())) return;

      this.activeTab--;
    },

    async submitFunction() {
      return this.editMode
        ? this.$store.dispatch("truth/update")
        : this.$store.dispatch("truth/create");
    },

    async submitForm() {
      this.submitLoading = true;

      try {
        this.res = await this.submitFunction();

        this.$router.push(`/profile/${this.user.id}/truth`);
      } catch (error) {
        console.log(error);
      }

      this.submitLoading = false;
    },
  },
};
</script>

<style></style>
