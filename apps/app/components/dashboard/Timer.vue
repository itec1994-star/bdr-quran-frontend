<template>
  <div class="flex items-center justify-center gap-x-8">
    <button
      class="flex items-center justify-center w-10 h-10 rounded-lg bg-accent text-white"
      @click="$emit('input', value - 300)"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke-width="1.5"
        stroke="currentColor"
        class="w-6 h-6"
      >
        <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 12h-15" />
      </svg>
    </button>

    <countdown :duration="value" />

    <button
      class="flex items-center justify-center w-10 h-10 rounded-lg bg-accent text-white"
      @click="$emit('input', value + 300)"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke-width="1.5"
        stroke="currentColor"
        class="w-6 h-6"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M12 4.5v15m7.5-7.5h-15"
        />
      </svg>
    </button>
  </div>
</template>

<script>
export default {
  props: {
    value: { type: Number, default: 2700 },
  },
};
</script>

<style></style>
