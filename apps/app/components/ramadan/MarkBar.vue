<template>
  <div class="rounded-lg relative bg-slate-300 p-2 overflow-hidden mb-4">
    <div
      class="absolute inset-y-0 right-0"
      :class="programMarkColor"
      :style="`width: ${mark}%`"
    />

    <div
      class="relative z-10 text-center font-bold text-white text-2xl leading-3 py-2"
    >
      {{ mark | percent(0, 1) }}
    </div>
  </div>
</template>

<script>
export default {
  props: {
    mark: { type: [String, Number], required: true },
  },

  computed: {
    programMarkColor() {
      if (this.mark >= 80) return "bg-success";
      if (this.mark >= 60) return "bg-warning";
      return "bg-error";
    },
  },
};
</script>

<style></style>
