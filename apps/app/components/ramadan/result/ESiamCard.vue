<template>
  <div class="border border-dashed rounded-lg shadow p-4 mb-2" :class="classes">
    <div class="flex items-center gap-x-4 mb-2">
      <misc-circle small :color="esiam.color" class="mb-1" />

      <div class="font-bold flex-grow">الصيام الالكتروني</div>

      <div class="font-bold text-xl" :class="textClasses">
        <misc-time-to-text
          v-if="esiam.hours"
          no-color
          class="text-error text-sm"
          :time="esiam.hours"
        />

        <div v-else class="success-text">%100</div>
      </div>
    </div>

    <p>انتبه! كل ربع ساعة تضييع وقت تنقص علامتين من البرنامج!</p>
  </div>
</template>

<script>
export default {
  filters: {
    // round number to the nearest 0.25
    Rounded(value) {
      return Math.round(value * 4) / 4;
    },
  },

  props: {
    esiam: { type: Object, required: true },
  },

  computed: {
    classes() {
      return {
        "bg-error-light border-error": this.esiam.color === "red",
        "bg-success-light border-success": this.esiam.color === "green",
        "bg-warning-light border-warning": this.esiam.color === "yellow",
      };
    },

    textClasses() {
      return {
        "text-error": this.esiam.color === "red",
        "text-success": this.esiam.color === "green",
        "text-warning": this.esiam.color === "yellow",
      };
    },
  },
};
</script>

<style></style>
