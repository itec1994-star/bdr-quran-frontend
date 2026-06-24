<template>
  <button
    class="flex items-center transition-colors bg-primary-light hover:bg-blue-100 px-4 py-2 rounded-lg"
    :class="{ 'justify-center w-full': icon }"
    :disabled="loading"
    @click="$emit('click', $event)"
  >
    <span v-if="loading" class="loading loading-spinner bg-primary ml-2" />

    <svg
      v-else
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke-width="1.5"
      stroke="currentColor"
      class="w-4 h-4 text-primary ml-2 mb-1"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M12 4.5v15m7.5-7.5h-15"
      />
    </svg>

    <span class="text-primary font-medium">
      <slot></slot>
    </span>
  </button>
</template>

<script>
export default {
  props: {
    color: { type: String, default: "primary" },

    icon: { type: Boolean, default: false },

    loading: { type: Boolean, default: false },
  },
};
</script>
