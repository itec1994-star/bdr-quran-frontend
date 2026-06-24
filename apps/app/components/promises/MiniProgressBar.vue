<template>
  <div class="relative h-4 bg-slate-300 rounded-full overflow-hidden">
    <div
      class="absolute top-0 right-0 h-full transition-all duration-500"
      :class="{
        'bg-success': percentage >= 80,
        'bg-warning': percentage >= 60 && percentage < 80,
        'bg-error': percentage < 60,
      }"
      :style="{ width: `${percentage}%` }"
    ></div>
  </div>
</template>

<script>
export default {
  props: {
    completed: {
      type: Number,
      required: true,
    },
    total: {
      type: Number,
      required: true,
    },
  },

  computed: {
    percentage() {
      if (!this.total) return 0;
      return Math.round((this.completed / this.total) * 100);
    },
  },
};
</script>
