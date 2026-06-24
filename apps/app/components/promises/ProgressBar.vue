<template>
  <div class="flex w-full">
    <div
      v-for="(date, i) in dateRange"
      :key="date"
      class="h-4 flex-1 border !border-white"
      :class="{
        'bg-success': isDateChecked(date),
        'bg-error': !isDateChecked(date),
        'rounded-r-full': i == 0,
        'rounded-l-full': i == dateRange.length - 1,
      }"
    />
  </div>
</template>

<script>
import dayjs from "dayjs";

export default {
  props: {
    startDate: {
      type: String,
      required: true,
    },
    checkedDates: {
      type: Array,
      default: () => [],
    },
  },

  computed: {
    dateRange() {
      const start = dayjs(this.startDate);
      const today = dayjs();
      const dates = [];

      let currentDate = start;
      while (currentDate.isBefore(today) || currentDate.isSame(today, "day")) {
        dates.push(currentDate.format("YYYY-MM-DD"));
        currentDate = currentDate.add(1, "day");
      }

      return dates;
    },
  },

  methods: {
    isDateChecked(date) {
      return this.checkedDates.some((checkedDate) => checkedDate.date === date);
    },
  },
};
</script>

<style></style>
