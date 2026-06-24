<template>
  <div class="relative bg-slate-300 p-4 mb-4">
    <div
      class="absolute inset-0 bg-gradient-to-l from-rose-800 via-violet-600 to-success"
    />

    <div class="absolute z-10 inset-y-0 w-1 border-r-2 border-rose-800 right-0">
      <div class="absolute text-sm top-8 text-rose-800">عقوق</div>
    </div>

    <div
      class="absolute z-10 inset-y-0 w-1 border-r-2 border-violet-600 right-1/2"
    >
      <div class="absolute text-sm top-8 text-violet-600 translate-x-1/2">
        حيادي
      </div>
    </div>

    <div class="absolute z-10 inset-y-0 w-1 border-l-2 border-success left-0">
      <div class="absolute text-sm top-8 left-0.5 text-success">بر</div>
    </div>

    <div class="absolute flex -inset-0.5">
      <div class="relative w-1/2">
        <div
          class="h-full transition-all absolute right-0 bg-slate-200 border border-slate-200"
          :style="negativeBarStyle"
        />
      </div>

      <div class="relative w-1/2">
        <div
          class="h-full transition-all absolute left-0 bg-slate-200 border border-slate-200"
          :style="positiveBarStyle"
        />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    mark: { type: [String, Number], required: true },
  },

  computed: {
    markPercentage() {
      return this.mark * 4; // full mark is 25
    },

    negativeBarStyle() {
      let width = Math.min(100 + this.markPercentage, 100);
      return { width: `${width}%` };
    },

    positiveBarStyle() {
      let width = Math.min(100 - this.markPercentage, 100);
      return { width: `${width}%` };
    },
  },
};
</script>

<style></style>
