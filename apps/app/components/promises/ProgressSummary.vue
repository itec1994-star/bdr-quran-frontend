<template>
  <div
    :class="[
      'rounded-lg p-4 mb-6',
      {
        'bg-success-light': completionPercentage >= 80,
        'bg-warning-light':
          completionPercentage >= 60 && completionPercentage < 80,
        'bg-error-light': completionPercentage < 60,
      },
    ]"
  >
    <div class="text-center font-semibold mb-4">ملخص التقدم</div>

    <div class="flex justify-center items-center gap-x-4 mb-4">
      <div
        :class="[
          'text-3xl font-bold text-center',
          {
            'text-success': completionPercentage >= 80,
            'text-warning':
              completionPercentage >= 60 && completionPercentage < 80,
            'text-error': completionPercentage < 60,
          },
        ]"
      >
        {{ completedCount }}
        <div class="text-sm">مكتمل</div>
      </div>

      <div class="w-[1px] h-[60px] bg-slate-400"></div>

      <div class="text-slate-800 text-3xl font-bold text-center">
        {{ total }}
        <div class="text-sm">إجمالي</div>
      </div>
    </div>

    <div class="relative h-4 bg-slate-100 rounded-full overflow-hidden">
      <promises-progress-bar
        :start-date="startDate"
        :checked-dates="checkedDates"
        class="mb-6"
      />
    </div>
    <div class="text-center font-bold text-slate-500 mt-2">
      {{ completionPercentage }}% من الأيام مكتملة
    </div>
  </div>
</template>

<script>
export default {
  props: {
    startDate: {
      type: String,
      required: true,
    },
    checkedDates: {
      type: Array,
      required: true,
    },
    total: {
      type: Number,
      required: true,
    },
  },

  computed: {
    completedCount() {
      return this.checkedDates.length;
    },

    completionPercentage() {
      if (!this.total) return 0;
      return Math.round((this.completedCount / this.total) * 100);
    },
  },
};
</script>
