<template>
  <div class="grid grid-cols-2 gap-x-2">
    <label
      class="label border border-dashed rounded mb-2 px-4 py-2"
      :class="{ 'bg-success-light border-success': !!value }"
    >
      <span class="label-text">إيجابي</span>

      <input
        :value="true"
        type="radio"
        :name="`mokoth-${index}`"
        class="radio radio-sm checked:bg-success"
        :checked="!!value"
        @input="$emit('input', true)"
      />
    </label>

    <label
      class="label border border-dashed rounded mb-2 px-4 py-2"
      :class="{ 'bg-error-light border-error': !value }"
    >
      <span class="label-text">سلبي</span>

      <input
        :value="false"
        type="radio"
        :name="`mokoth-${index}`"
        class="radio radio-sm checked:bg-error"
        :checked="!value"
        @input="$emit('input', false)"
      />
    </label>
  </div>
</template>

<script>
export default {
  props: {
    value: { type: [Boolean, Number], default: true },
    index: { type: Number, required: true },
  },
};
</script>

<style></style>
