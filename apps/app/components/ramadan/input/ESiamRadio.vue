<template>
  <div class="my-1">
    <label
      class="label border border-dashed rounded mb-2 px-2 py-2"
      :class="{ 'bg-success-light border-success': value === 0 }"
    >
      <span class="label-text">صيام كامل 😃</span>

      <input
        :value="0"
        type="radio"
        name="e_siam"
        class="radio radio-sm checked:bg-success"
        :checked="value === 0"
        @input="$emit('input', 0)"
      />
    </label>

    <label
      class="label border border-dashed rounded mb-2 px-2 py-2"
      :class="{ 'bg-error-light border-error': value !== 0 }"
    >
      <span class="label-text">فطرت 😥</span>

      <input
        type="radio"
        name="e_siam"
        class="radio radio-sm checked:bg-error"
        :checked="value !== 0"
        @input="$emit('input', 0.25)"
      />
    </label>

    <template v-if="value">
      <div class="flex gap-x-1 mt-4">
        كم فطرت؟

        <misc-time-to-text :time="value" no-color class="text-error" />
      </div>

      <tailwind-range-input
        :value="value"
        :max="5"
        :step="0.25"
        class="mb-4"
        @input="$emit('input', $event)"
      />
    </template>
  </div>
</template>

<script>
export default {
  props: {
    value: { type: [Number, String], default: 0 },
  },
};
</script>

<style></style>
