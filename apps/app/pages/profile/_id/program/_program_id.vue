<template>
  <div class="bg-slate-200 pb-6 pt-3">
    <div class="container">
      <div
        class="sticky py-3 bg-slate-200 z-50 -top-px flex items-center gap-x-2"
      >
        <div class="text-2xl text-slate-800 font-bold">علامة البرنامج</div>

        <div
          v-if="!loading"
          class="font-black text-center text-4xl"
          :class="pointsColor"
        >
          {{ programMark | number("0,0") }}
        </div>
      </div>

      <misc-card-placeholder v-if="loading" class="h-screen" />

      <div v-else class="bg-white rounded-lg shadow p-4">
        <label class="mb-1">التاريخ</label>

        <program-date-select v-model="date" />

        <label class="mb-1">الفرائض</label>

        <tailwind-range-input v-model="faraed" :max="5" show-labels />

        <label class="mb-1">السنن</label>

        <tailwind-range-input v-model="sunan" :max="18" :step="2" show-labels />

        <tailwind-switch v-model.number="duha"> ضحى </tailwind-switch>
        <tailwind-switch v-model.number="awabeen"> أوابين </tailwind-switch>
        <tailwind-switch v-model.number="witr"> وتر</tailwind-switch>

        <hr class="border-t-2 border-dashed my-4" />

        <div class="flex gap-x-1">
          التهجد:

          <misc-time-to-text :time="tahajud" />
        </div>

        <div class="text-slate-500 leading-4 text-xs mb-2">
          المطلوب ربع ساعة في اليوم
        </div>

        <tailwind-range-input
          v-model.number="tahajud"
          :max="2"
          :step="0.25"
          class="mb-4"
        />

        <div class="flex gap-x-1">
          القيام:

          <misc-time-to-text :time="qiam" />
        </div>

        <div class="text-slate-500 leading-4 text-xs mb-2">
          المطلوب نصف ساعة في اليوم
        </div>

        <tailwind-range-input v-model.number="qiam" :max="2" :step="0.25" />

        <hr class="border-t-2 border-dashed my-4" />

        <label class="mb-1">المكوث</label>

        <program-mokoth-radio-input v-model="mokoth" />

        <tailwind-switch v-model="bakarah"> بقرة </tailwind-switch>
        <tailwind-switch v-model="anaam"> انعام ويس </tailwind-switch>

        <hr class="border-t-2 border-dashed my-4" />

        <div class="flex gap-x-1">
          الحفظ:

          <misc-time-to-text :time="hifz" />
        </div>

        <tailwind-range-input v-model.number="hifz" :max="3" :step="0.25" />

        <div class="flex gap-x-1">
          جلسة ذكر:

          <misc-time-to-text :time="awrad" />
        </div>

        <div class="text-slate-500 leading-4 text-xs mb-2">
          الساعات المحسوبة ضمن جلسة ذكر حصراً
        </div>

        <tailwind-range-input v-model.number="awrad" :max="3" :step="0.25" />

        <tailwind-switch v-model="siam"> صيام </tailwind-switch>

        <hr class="border-t-2 border-dashed my-4" />

        <div class="flex gap-x-1">
          الوقت الضائع:

          <misc-time-to-text :time="lost_time" no-color class="text-error" />
        </div>

        <tailwind-range-input
          v-model.number="lost_time"
          :step="0.25"
          :max="8"
        />

        <div class="flex justify-end gap-x-2 mt-6">
          <button
            class="bg-slate-200 text-slate-500 px-4 py-2 rounded-lg"
            @click="$router.push(`/profile/${user.id}/program`)"
          >
            الغاء
          </button>

          <button
            class="btn btn-primary"
            :class="{ loading: submitLoading }"
            :disabled="submitLoading"
            @click="submitForm"
          >
            حفظ التغييرات
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import { createHelpers } from "vuex-map-fields";

// two way binding for vuex data
const { mapFields: mapProgram } = createHelpers({
  getterType: "program/getField",
  mutationType: "program/updateField",
});

export default {
  data: () => ({
    loading: false,
    submitLoading: false,
  }),

  async fetch() {
    this.id = this.$route.params.program_id;

    this.$store.commit("program/RESET_PROGRAM");

    this.editMode = this.id !== "create";

    this.loading = true;

    if (this.editMode) await this.$store.dispatch("program/get", this.id);

    this.loading = false;
  },

  computed: {
    user() {
      return this.$store.state.user || {};
    },

    pointsColor() {
      return this.programMark < 60
        ? "text-error"
        : this.programMark < 80
        ? "text-warning"
        : "text-success";
    },

    ...mapGetters("program", ["programMark"]),

    ...mapProgram([
      "program.date",
      "program.points",
      "program.faraed",
      "program.sunan",
      "program.tahajud",
      "program.duha",
      "program.awabeen",
      "program.witr",
      "program.qiam",
      "program.mokoth",
      "program.bakarah",
      "program.anaam",
      "program.siam",
      "program.hifz",
      "program.awrad",
      "program.lost_time",
    ]),
  },

  methods: {
    async submitFunction() {
      return this.editMode
        ? this.$store.dispatch("program/update")
        : this.$store.dispatch("program/create", this.user.id);
    },

    async submitForm() {
      this.submitLoading = true;
      try {
        await this.submitFunction();

        this.$router.push(`/profile/${this.user.id}/program`);
      } catch (error) {
        console.log(error);
      }
      this.submitLoading = false;
    },
  },
};
</script>

<style></style>
