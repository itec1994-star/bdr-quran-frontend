<template>
  <div class="shadow-lg bg-white rounded mb-4">
    <div class="text-lg min-h-[40px] bg-slate-100 font-medium py-2 px-4">
      {{ title }}
    </div>

    <div class="p-4">
      <slot></slot>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    title: { type: String, default: "" },
  },
};
</script>
