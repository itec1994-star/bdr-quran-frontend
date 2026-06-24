<template>
  <div>
    <div class="relative mb-6">
      <div
        class="h-8 flex items-center rounded-l mb-2"
        :class="actualColor"
        :style="`width: ${actualWidth}%`"
      >
        <div class="text-white mr-2">
          <strong class="text-lg">{{ actual | number(format) }}</strong>
          {{ label }}
        </div>
      </div>
      <div
        class="h-8 flex items-center rounded-l bg-slate-400"
        :style="`width: ${expectedWidth}%`"
      >
        <div class="text-white mr-2">
          <strong class="text-lg">{{ expected | number(format) }}</strong>
          {{ label }}
        </div>
      </div>

      <div
        class="absolute inset-y-0 -scale-y-125 w-1 border-r-2 border-slate-400 right-0"
      ></div>
    </div>

    <div class="flex gap-x-4">
      <div class="flex gap-x-2 items-center text-sm">
        <div class="w-2 h-2" :class="actualColor"></div>
        الفعلي
      </div>

      <div class="flex gap-x-2 items-center text-sm">
        <div class="w-2 h-2 bg-slate-400"></div>

        المطلوب إلى اليوم
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    actual: { type: [Number, String], required: true },
    expected: { type: [Number, String], required: true },
    label: { type: String, default: "" },
    format: { type: String, default: "0,0" },
  },

  data: () => ({
    loading: false,
  }),

  computed: {
    actualColor() {
      if (this.actual > this.expected * 0.8) return "bg-success";
      else if (this.actual > this.expected / 2) return "bg-warning";
      else return "bg-error";
    },

    actualWidth() {
      // max it to 100
      return Math.min((this.actual / this.expected) * 100, 100);
    },

    expectedWidth() {
      // max it to 100
      return Math.min((this.expected / this.actual) * 100, 100);
    },
  },
};
</script>

<style></style>
