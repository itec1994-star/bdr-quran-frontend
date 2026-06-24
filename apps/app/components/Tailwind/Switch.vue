<template>
  <label class="cursor-pointer flex items-center gap-x-4 mb-2">
    <input
      type="checkbox"
      class="toggle toggle-primary"
      :checked="value"
      @input="$emit('input', $event.target.checked)"
    />
    <slot></slot>
  </label>
</template>

<script>
export default {
  props: {
    value: { type: [Boolean, Number], default: false },
  },
};
</script>
