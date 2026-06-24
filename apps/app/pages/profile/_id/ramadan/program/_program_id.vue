<template>
  <div class="py-6">
    <div v-if="loading" class="container">
      <misc-card-placeholder />
    </div>

    <template v-else-if="!finished">
      <ul class="steps w-full font-bold mb-6">
        <li
          v-for="(item, index) in tabs"
          :key="item"
          class="step"
          :class="{ 'step-primary': index <= activeTab }"
        >
          {{ item }}
        </li>
      </ul>

      <tailwind-error-alert v-if="activeTab > 0 && !date" class="mx-6">
        يرجى تعبئة حقل التاريخ
      </tailwind-error-alert>

      <div class="container">
        <div class="bg-white rounded-lg shadow p-4">
          <validation-observer ref="form">
            <div v-if="activeTab === 0">
              <label class="mb-1">التاريخ</label>

              <ramadan-date-select v-model="date" />

              <hr class="border-t-2 border-dashed my-4" />

              <div class="flex gap-x-1">
                التهجد:

                <misc-time-to-text :time="tahajud" />
              </div>

              <div class="text-slate-500 leading-4 text-xs mb-2">
                المطلوب نصف ساعة في اليوم
              </div>

              <tailwind-range-input
                v-model.number="tahajud"
                :max="3"
                :step="0.25"
                class="mb-4"
              />

              <label class="mb-1">المكوث</label>

              <ramadan-input-mokoth-radio v-model="mkoth" class="mb-4" />

              <label class="mb-1">التراويح</label>

              <tailwind-range-input
                v-model="taraweh"
                :max="20"
                :step="2"
                show-labels
              />

              <tailwind-switch v-model.number="taraweh_full">
                هل صليتها بجزء؟
              </tailwind-switch>

              <hr class="border-t-2 border-dashed my-4" />

              <label class="mb-1">التهليل</label>

              <ramadan-input-tahlil v-model="tahlil" class="mb-4" />

              <tailwind-alert v-if="!isFirstProgram && statistics.tahlil">
                <div class="text-sm">
                  تذكرة: هللت حتى الآن
                  <strong class="mr-1">{{ statistics.tahlil }}</strong>
                </div>
              </tailwind-alert>

              <hr class="border-t-2 border-dashed my-4" />

              <label class="mb-1">الفرائض</label>

              <tailwind-range-input v-model="faraed" :max="5" show-labels />

              <label class="mb-1">السنن</label>

              <tailwind-range-input
                v-model="sunan"
                :max="18"
                :step="2"
                show-labels
              />

              <tailwind-switch v-model.number="duha"> ضحى </tailwind-switch>
              <tailwind-switch v-model.number="awabeen">
                أوابين
              </tailwind-switch>
              <tailwind-switch v-model.number="wetr"> وتر</tailwind-switch>

              <hr class="border-t-2 border-dashed my-4" />

              <label class="mb-1">الفرائض على الوقت</label>

              <tailwind-range-input
                v-model="faraed_on_time"
                :max="5"
                show-labels
              />

              <label class="mb-1">صلاة الفرض بالمحفوظ</label>

              <tailwind-range-input
                v-model="tikrar_on_faraed"
                :max="5"
                show-labels
              />

              <div class="flex gap-x-1">
                الذكر:

                <misc-time-to-text :time="zikr_hours" />
              </div>

              <div class="text-slate-500 leading-4 text-xs mb-2">
                ساعات الذكر مختلفة عن جلسة الذكر قبل المغرب
              </div>

              <tailwind-range-input
                v-model.number="zikr_hours"
                :max="3"
                :step="0.25"
                class="mb-4"
              />

              <tailwind-switch v-model.number="zikr">
                جلسة ذكر قبل المفرب
              </tailwind-switch>

              <tailwind-switch v-model.number="zikr_tahajud">
                جلسة استغفار قبل الفجر
              </tailwind-switch>

              <tailwind-switch v-model.number="fajr_on_mosque">
                صلاة الفجر بالمسجد
              </tailwind-switch>

              <tailwind-switch v-model.number="mokoth_duha">
                مكوث للضحى
              </tailwind-switch>

              <tailwind-switch v-model.number="suhur_on_time">
                تأخير السحور
              </tailwind-switch>

              <template v-if="$isGR">
                <hr class="border-t-2 border-dashed my-4" />

                <div class="flex gap-x-1">
                  الدراسة:

                  <misc-time-to-text :time="study" />
                </div>

                <tailwind-range-input
                  v-model.number="study"
                  :max="8"
                  :step="0.25"
                  class="mb-4"
                />
              </template>

              <div class="flex justify-end gap-x-2 mt-6">
                <button
                  class="bg-slate-200 text-slate-500 px-4 py-2 rounded-lg"
                  @click="$router.push(`/profile/${user.id}/ramadan`)"
                >
                  الغاء
                </button>

                <button
                  class="btn px-8 min-h-[40px] h-[40px] py-0 btn-primary"
                  @click="activeTab = 1"
                >
                  التالي
                </button>
              </div>
            </div>

            <div v-else-if="activeTab === 1">
              <template v-if="isFirstProgram">
                <label class="mb-2">كم صفحة ستراجع للتحضير لمسابقة سرد ؟</label>

                <tailwind-warning-alert class="py-2 mt-2">
                  <div class="text-sm">
                    يجب إدخال هدف مراجعة التكرار خلال رمضان
                  </div>
                </tailwind-warning-alert>

                <tailwind-input
                  v-model.number="tikrar_pages_goal"
                  type="number"
                  dense
                  placeholder="هدف مراجعة سبر (بالصفحات)"
                />

                <label class="mb-2">كم تستغرق وقت لتلاوة جزء عادي ؟؟</label>

                <tailwind-warning-alert class="py-2 mt-2">
                  <div class="text-sm">
                    بناء على هذا الوقت سيتم احتساب ساعات التلاوة اليومية بناء
                    على عدد الصفحات
                  </div>
                </tailwind-warning-alert>

                {{ tilaweh_avg }} دقيقة

                <tailwind-range-input
                  v-model.number="tilaweh_avg"
                  :max="30"
                  :step="1"
                  class="mb-4"
                />

                <hr class="border-t-2 border-dashed my-4" />
              </template>

              <label class="mb-1">صفحات التلاوة</label>

              <div class="text-slate-500 leading-4 text-xs mb-2">
                يتم احتساب التوقيت بناء على الوقت الذي تحتاجه لقراءة جزء
              </div>

              <tailwind-input
                v-model.number="tilaweh"
                type="number"
                dense
                placeholder="ادخل صفحات التلاوة"
              />

              <tailwind-alert v-if="!isFirstProgram && statistics.tilaweh">
                <div class="text-sm">
                  تذكرة: انت الآن في الصفحة
                  <strong class="mr-1">{{ statistics.tilaweh }}</strong>
                </div>
              </tailwind-alert>

              <hr class="border-t-2 border-dashed my-4" />

              <label class="mb-1">صفحات التلاوة المجودة</label>

              <div class="text-slate-500 leading-4 text-xs mb-2">
                وسطيا يتم حساب الجزء على أنه يأخذ 40 دقيقة
              </div>

              <tailwind-input
                v-model.number="tilaweh_m"
                type="number"
                dense
                placeholder="ادخل صفحات التلاوة المجودة"
              />

              <tailwind-alert v-if="!isFirstProgram && statistics.tilaweh_m">
                <div class="text-sm">
                  تذكرة: انت الآن في الصفحة
                  <strong class="mr-1">{{ statistics.tilaweh_m }}</strong>
                </div>
              </tailwind-alert>

              <hr class="border-t-2 border-dashed my-4" />

              <div class="flex gap-x-1">
                الحفظ:

                <misc-time-to-text :time="hifz" />
              </div>

              <div class="text-slate-500 leading-4 text-xs mb-2">
                المطلوب ساعة في اليوم . يرجى احتساب ساعات الجديد والقديم
                والتكرار + ساعات صلاة القيام في التكرار أو صلاة القيام في حفظ
                الجديد
              </div>

              <tailwind-range-input
                v-model.number="hifz"
                :max="$isGR ? 8 : 4"
                :step="0.25"
                class="mb-4"
              />

              <hr class="border-t-2 border-dashed my-4" />

              <label class="mb-1">صفحات الجديد المحفوظة</label>

              <tailwind-input
                v-model.number="new_pages"
                type="number"
                dense
                placeholder="ادخل صفحات الجديد"
              />

              <tailwind-alert v-if="!isFirstProgram">
                <div class="text-sm">
                  لا تنس أن الوظيفة هي حفظ
                  <strong class="mx-1"> {{ newPagesGoal }} </strong> جديد يومياً
                </div>
              </tailwind-alert>

              <label class="mb-1">صفحات التكرار المراجعة</label>

              <tailwind-input
                v-model.number="tikrar_pages"
                type="number"
                dense
                placeholder="ادخل صفحات التكرار المراجعة"
              />

              <tailwind-alert v-if="!isFirstProgram">
                <div class="text-sm">
                  لا تنس أن الوظيفة هي مراجعة

                  <strong class="mx-1"> {{ tikrarPagesGoal }} </strong> صفحة
                  يومياً
                </div>
              </tailwind-alert>

              <div class="flex justify-end gap-x-2 mt-6">
                <button
                  class="bg-slate-200 text-slate-500 px-4 py-2 rounded-lg"
                  @click="activeTab = 0"
                >
                  السابق
                </button>

                <button
                  class="btn px-8 min-h-[40px] h-[40px] py-0 btn-primary"
                  @click="activeTab = 2"
                >
                  التالي
                </button>
              </div>
            </div>

            <div v-else-if="activeTab === 2">
              <label class="mb-1">الصيام الالكتروني</label>

              <ramadan-input-e-siam-radio v-model="e_siam" class="mb-4" />

              <div class="flex justify-end gap-x-2 mt-6">
                <button
                  class="bg-slate-200 text-slate-500 px-4 py-2 rounded-lg"
                  @click="activeTab = 1"
                >
                  السابق
                </button>

                <tailwind-create-btn
                  :loading="submitLoading"
                  @click="submitForm"
                >
                  حفظ التغييرات
                </tailwind-create-btn>
              </div>
            </div>
          </validation-observer>
        </div>
      </div>
    </template>

    <ramadan-result-card v-else />
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import { mapMultiRowFields, createHelpers } from "vuex-map-fields";
import { ValidationObserver, ValidationProvider } from "vee-validate";
import { isEmpty } from "lodash";

// two way binding for vuex data
const { mapFields: mapRamadan } = createHelpers({
  getterType: "ramadan/getField",
  mutationType: "ramadan/updateField",
});

export default {
  components: { ValidationObserver, ValidationProvider },

  data: () => ({
    loading: false,
    submitLoading: false,
    activeTab: 0,

    tabs: ["البرنامج", "الصحبة", "صيام الكتروني"],
    positiveBirPlaceholder: "ضب الفطور - تحضير السحور - الخ",
    negativeBirPlaceholder: "تأفف - رفع صوت - قلب خلقة",

    positiveMujahadaPlaceholder: "مجاهدة على المكوث - على القيام",

    finished: false,
  }),

  async fetch() {
    this.id = this.$route.params.program_id;

    this.$store.commit("ramadan/RESET_PROGRAM");

    this.loading = true;

    if (this.editMode) {
      await this.$store.dispatch("ramadan/get", this.id);

      this.finished = this.$route.query.mode === "view";
    }

    if (isEmpty(this.statistics)) {
      const userId = this.$route.params.id;

      await this.$store.dispatch("ramadan/listByStudent", userId);
    }

    this.loading = false;
  },

  computed: {
    user() {
      return this.$store.state.user || {};
    },

    editMode() {
      return this.$route.params.program_id !== "create";
    },

    ...mapGetters("ramadan", ["isFirstProgram"]),
    ...mapGetters(["newPagesGoal", "tikrarPagesGoal"]),

    ...mapRamadan([
      "statistics",
      "program.date",
      "program.tahajud",
      "program.mkoth",
      "program.taraweh",
      "program.taraweh_full",
      "program.e_siam",
      "program.tahlil",
      "program.faraed",
      "program.sunan",
      "program.duha",
      "program.awabeen",
      "program.wetr",
      "program.faraed_on_time",
      "program.tikrar_on_faraed",
      "program.zikr_hours",
      "program.zikr",
      "program.zikr_tahajud",
      "program.fajr_on_mosque",
      "program.mokoth_duha",
      "program.suhur_on_time",
      "program.study",
      "program.tilaweh",
      "program.tilaweh_avg",
      "program.tilaweh_m",
      "program.hifz",
      "program.new_pages",
      "program.tikrar_pages",
      "program.tikrar_pages_goal",
    ]),

    ...mapMultiRowFields("ramadan", ["program.mujahada_situations"]),
  },

  methods: {
    addBirSituation() {
      this.$store.commit("ramadan/ADD_BIR_SITUATION");
    },

    addMujahadaSituation() {
      this.$store.commit("ramadan/ADD_MUJAHADA_SITUATION");
    },

    removeBirSituation(index) {
      this.$store.commit("ramadan/REMOVE_BIR_SITUATION", index);
    },

    removeMujahadaSituation(index) {
      this.$store.commit("ramadan/REMOVE_MUJAHADA_SITUATION", index);
    },

    async submitFunction() {
      return this.editMode
        ? this.$store.dispatch("ramadan/update")
        : this.$store.dispatch("ramadan/create", this.user.id);
    },

    async submitForm() {
      this.submitLoading = true;

      try {
        this.res = await this.submitFunction();

        this.finished = true;

        // this.$router.push(`/profile/${this.user.id}/program`);
      } catch (error) {
        console.log(error);
      }
      this.submitLoading = false;
    },

    resultCardComponnet(color) {
      if (color === "green") return "tailwind-success-alert";
      if (color === "red") return "tailwind-error-alert";
      if (color === "yellow") return "tailwind-warning-alert";
    },
  },
};
</script>

<style></style>
