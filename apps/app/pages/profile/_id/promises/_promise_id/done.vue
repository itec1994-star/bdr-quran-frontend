<template>
  <div class="bg-slate-200 pb-6 pt-3">
    <div class="container">
      <div
        class="sticky py-3 bg-slate-200 z-50 -top-px flex items-center gap-x-2"
      >
        <div class="text-2xl text-slate-800 font-bold">
          {{ currentPromise.content }}
        </div>
      </div>

      <misc-card-placeholder v-if="loading" class="h-screen" />

      <div v-else class="bg-white rounded-lg shadow p-4 mb-8">
        <promises-progress-summary
          :start-date="currentPromise.start_date"
          :checked-dates="checkedItems"
          :total="dateRange.length"
        />

        <div class="bg-slate-200 rounded-lg px-4 mb-6">
          <div class="flex items-center mb-2">
            <div class="text-base flex-grow">عرض الفترة</div>

            <tailwind-select
              v-model="dateFilter"
              placeholder="اختر الفترة"
              :options="weekOptions"
              label="text"
              :reduce="(item) => item.value"
              :loading="loading"
              class="w-[180px]"
            />
          </div>

          <div class="grid grid-cols-2 gap-x-2" v-if="showDateRange">
            <div class="col-span-1">
              <div class="text-base flex-grow">من</div>
              <input
                v-model="startDate"
                type="date"
                class="w-full p-2 border rounded-lg"
                :max="endDate"
              />
            </div>

            <div class="col-span-1">
              <div class="text-base flex-grow">إلى</div>
              <input
                v-model="endDate"
                type="date"
                class="w-full p-2 border rounded-lg"
                :min="startDate"
              />
            </div>
          </div>
        </div>

        <div class="space-y-2">
          <div
            v-for="date in filteredDateRange"
            :key="date"
            class="flex items-center justify-between p-2 border rounded-lg"
          >
            <div class="text-slate-600">
              {{ formatDate(date) }}
            </div>

            <tailwind-switch
              :value="isDateChecked(date)"
              @input="toggleDate(date, $event)"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { createHelpers } from "vuex-map-fields";
import dayjs from "dayjs";

const { mapFields: mapPromise } = createHelpers({
  getterType: "promise/getField",
  mutationType: "promise/updateField",
});

export default {
  data: () => ({
    loading: false,
    dateFilter: "all",
    startDate: null,
    endDate: null,
  }),

  async fetch() {
    this.loading = true;

    const userId = this.$route.params.id;
    const promiseId = this.$route.params.promise_id;

    await Promise.all([
      this.$store.dispatch("promise/get", {
        studentId: userId,
        promiseId,
      }),
      this.$store.dispatch("promise/listCheckedItems", {
        studentId: userId,
        promiseId,
      }),
    ]);

    this.loading = false;
  },

  computed: {
    ...mapPromise(["currentPromise", "checkedItems"]),

    user() {
      return this.$store.state.user || {};
    },

    dateRange() {
      if (!this.currentPromise?.start_date) return [];

      const startDate = dayjs(this.currentPromise.start_date);
      const today = dayjs();
      const dates = [];

      let currentDate = startDate;
      while (currentDate.isBefore(today) || currentDate.isSame(today, "day")) {
        dates.push(currentDate.format("YYYY-MM-DD"));
        currentDate = currentDate.add(1, "day");
      }

      return dates;
    },

    weekOptions() {
      const today = dayjs();
      return [
        {
          text: "الكل",
          value: "all",
        },
        {
          text: "الأسبوع الحالي",
          value: today.startOf("week").format("YYYY-MM-DD"),
        },
        {
          text: "الأسبوع الماضي",
          value: today.subtract(1, "week").startOf("week").format("YYYY-MM-DD"),
        },
        {
          text: "تخصيص",
          value: "custom",
        },
      ];
    },

    showDateRange() {
      return this.dateFilter === "custom";
    },

    filteredDateRange() {
      if (this.dateFilter === "all") return this.dateRange;
      if (this.dateFilter === "custom") {
        if (!this.startDate || !this.endDate) return [];
        const start = dayjs(this.startDate);
        const end = dayjs(this.endDate);
        return this.dateRange.filter((date) => {
          const dateObj = dayjs(date);
          return dateObj.isAfter(start) && dateObj.isBefore(end);
        });
      }

      const startOfWeek = dayjs(this.dateFilter);
      const endOfWeek = startOfWeek.endOf("week");
      return this.dateRange.filter((date) => {
        const dateObj = dayjs(date);
        return dateObj.isAfter(startOfWeek) && dateObj.isBefore(endOfWeek);
      });
    },
  },

  methods: {
    formatDate(date) {
      return dayjs(date).format("dddd، D MMMM YYYY");
    },

    isDateChecked(date) {
      return this.checkedItems.some((item) => item.date === date);
    },

    async toggleDate(date, isChecked) {
      const userId = this.$route.params.id;
      const promiseId = this.$route.params.promise_id;

      try {
        if (isChecked) {
          await this.$store.dispatch("promise/checkPromise", {
            studentId: userId,
            promiseId,
            date,
          });
        } else {
          await this.$store.dispatch("promise/uncheckPromise", {
            studentId: userId,
            promiseId,
            date,
          });
        }
      } catch (error) {
        console.error(error);
        // Revert the checkbox state if the API call fails
        event.target.checked = !isChecked;
      }
    },
  },
};
</script>

<style></style>
