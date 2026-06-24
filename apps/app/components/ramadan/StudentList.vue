<template>
  <dots-loader v-if="loading" />

  <div v-else>
    <div class="flex items-center mb-8">
      <div class="flex flex-col flex-grow">
        <div class="text-xl font-bold">اوائل {{ sort.text }}</div>
        <div class="text-slate-500">{{ expectedValueText }}</div>
      </div>

      <button
        @click="showSort = true"
        class="mr-3 p-3 bg-purple-100 rounded-lg"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-6 w-6 text-accent"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
          />
        </svg>
      </button>
    </div>

    <div class="grid md:grid-cols-2 gap-5">
      <div
        v-for="student in sortedStudents"
        class="rounded-xl border border-transparent"
        :key="student.id"
        style="background: linear-gradient(45deg, #3699ff, #1bc5bd)"
      >
        <div class="py-3 px-4 bg-white rounded-xl" style="margin: 1px">
          <div class="flex items-center">
            <img
              class="rounded h-12 w-12 object-cover"
              :src="`https://api.evally.net/${student.image}`"
              alt=""
            />

            <div class="flex-grow mx-4">
              <nuxt-link
                :to="`/profile/${student.id}/ramadan`"
                class="font-bold font-lg text-slate-700 mb-2"
              >
                {{ student.name }}
              </nuxt-link>
            </div>

            <div
              class="text-xl font-bold"
              :class="formattedColor(student[sort.value])"
            >
              {{ formattedValue(student[sort.value]) }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <transition name="slide">
      <div
        class="rounded-t-2xl shadow-[0_0_50px_-12px_rgba(0,0,0,0.25)] fixed bottom-16 inset-x-0 bg-white"
        v-if="showSort"
      >
        <div class="container py-4">
          <div class="flex justify-between text-slate-600 mb-4">
            <div class="text-xl">ترتيب بحسب</div>

            <tailwind-btn-icon @click="showSort = false">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </tailwind-btn-icon>
          </div>

          <label
            v-for="sortItem in sortItems"
            :key="sortItem.value"
            class="label border border-dashed rounded mb-2 px-4 py-2"
            :class="{
              'bg-primary-light border-primary': sort === sortItem,
            }"
          >
            <span>{{ sortItem.text }}</span>

            <input
              :value="sortItem"
              type="radio"
              name="sort-by"
              class="radio radio-sm checked:bg-primary"
              :checked="sort == sortItem"
              @input="sort = sortItem"
            />
          </label>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
import { createHelpers } from "vuex-map-fields";

const { mapFields: mapRamadan } = createHelpers({
  getterType: "ramadan/getField",
  mutationType: "ramadan/updateField",
});
export default {
  data: () => ({
    loading: false,

    showSort: false,

    sort: { text: "البرامج", value: "ramadan_programs_avg_mark" },

    sortItems: [
      { text: "البرامج", value: "ramadan_programs_avg_mark" },
      { text: "الجديد", value: "ramadan_programs_sum_new_pages" },
      { text: "تحضير سرد", value: "ramadan_programs_sum_tikrar_pages" },
      {
        text: "الصيام الكتروني",
        value: "ramadan_programs_sum_e_siam",
        sortAsc: true,
      },
      { text: "التهليل", value: "ramadan_programs_sum_tahlil" },
      { text: "البرامج المقدمة", value: "ramadan_programs_count" },
    ],
  }),

  async fetch() {
    this.loading = true;

    const groupId = this.$route.params.id;

    await this.$store.dispatch("ramadan/students", groupId);

    this.loading = false;
  },

  computed: {
    ...mapRamadan(["students"]),

    sortedStudents() {
      return [...this.students].sort((a, b) => {
        if (this.sort.sortAsc) {
          return a[this.sort.value] - b[this.sort.value];
        }

        return b[this.sort.value] - a[this.sort.value];
      });
    },

    todayRamadan() {
      return this.$dayjs(this.$dayjs()).diff("2025-03-01", "day");
    },

    expectedValueText() {
      // switch on active sort
      switch (this.sort.value) {
        case "ramadan_programs_sum_suhbah_hours":
          return `المطلوب إلى اليوم ${this.todayRamadan * 2} ساعة`;

        case "ramadan_programs_sum_tahlil":
          return `المطلوب إلى اليوم ${this.todayRamadan * 2500} مرة`;
      }
    },
  },

  methods: {
    formattedValue(number) {
      // switch on active sort
      switch (this.sort.value) {
        case "ramadan_programs_avg_mark":
          // round to nearest 1 and add "%"
          return Math.round(number) + "%";

        case "ramadan_programs_sum_suhbah_hours":
          // round number to .25
          return Math.round(number * 4) / 4 + " ساعة";

        case "ramadan_programs_sum_new_pages":
          // round number to .25
          return Math.round(number * 4) / 4 + " صفحة";

        case "ramadan_programs_sum_tikrar_pages":
          // round number to .25
          return Math.round(number * 4) / 4 + " صفحة";

        case "ramadan_programs_sum_e_siam":
          if (number === 0) return "كامل";
          if (number) return number + " ساعة";
          return "غير محدد";

        case "ramadan_programs_sum_bir_points":
          // if number is positive add "+" prefix to it
          return (number > 0 ? "+ " + number : number || 0) + " موقف";

        default:
          return number;
      }
    },

    formattedColor(number) {
      // switch on active sort
      switch (this.sort.value) {
        case "ramadan_programs_avg_mark":
          // Math.round(number) >= 80 ? "text-success" : Math.round(number) >= 60 ? "text-warning" : "text-error"
          const rounded = Math.round(number);

          return rounded >= 80
            ? "text-success"
            : rounded >= 60
            ? "text-warning"
            : "text-error";

        case "ramadan_programs_sum_suhbah_hours":
          return number > 0 ? "text-success" : "text-error";

        case "ramadan_programs_sum_new_pages":
          return number > 0 ? "text-success" : "text-error";

        case "ramadan_programs_sum_tikrar_pages":
          return number > 0 ? "text-success" : "text-error";

        case "ramadan_programs_sum_e_siam":
          return number !== 0 ? "text-error" : "text-success";

        case "ramadan_programs_sum_bir_points":
          return number > 0 ? "text-success" : "text-error";
      }
    },
  },
};
</script>

<style></style>
