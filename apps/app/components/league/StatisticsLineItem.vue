<template>
  <div
    class="bg-[#1e2433] text-white border-b border-b-slate-700 flex items-center gap-x-2"
  >
    <div class="order">
      <div class="text-slate-800">
        {{ index }}
      </div>
    </div>

    <div class="flex-grow font-bold ps-4">{{ name }}</div>

    <div class="text-2xl font-black pe-4">
      {{ number }}
    </div>
  </div>
</template>

<script>
export default {
  props: {
    name: { type: String, required: true },
    number: { type: [String, Number], required: true },
    index: { type: Number, required: true },
  },
};
</script>

<style scoped lang="scss">
.order {
  @apply relative w-[40px] bg-slate-300 font-black text-slate-300 text-center py-3;
  &::after {
    top: 0;
    content: "";
    position: absolute;
    border-top: 24px solid transparent;
    border-bottom: 24px solid transparent;
    left: 100%;
    border-left: 10px solid currentColor;
  }
}
</style>
