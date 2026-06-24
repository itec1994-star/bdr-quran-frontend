<template>
  <button class="text-error py-1" :class="classes" @click="$emit('click')">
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
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M6 18L18 6M6 6l12 12"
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
        ? "flex-grow rounded-lg bg-error-light"
        : "flex items-center";
    },
  },
};
</script>

<style></style>
