<template>
  <button class="text-success py-1" :class="classes" @click="$emit('click')">
    <span v-if="loading" class="loading loading-spinner" />

    <svg
      v-else
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke-width="1.5"
      stroke="currentColor"
      class="w-6 h-6 mx-auto"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.5 12.75l6 6 9-13.5"
      />
    </svg>
  </button>
</template>

<script>
export default {
  props: {
    loading: { type: Boolean, default: false },
    block: { type: Boolean, default: false },
  },

  computed: {
    classes() {
      return this.block
        ? "flex-grow rounded-lg bg-success-light"
        : "flex items-center";
    },
  },
};
</script>

<style></style>
