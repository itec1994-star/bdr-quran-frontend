<template>
  <div>
    <label
      class="label border border-dashed rounded mb-2 px-4 py-2"
      :class="{ 'bg-error-light border-error': value === 0 }"
    >
      <span class="label-text">لا شيء</span>

      <input
        :value="0"
        type="radio"
        name="mokoth"
        class="radio radio-sm checked:bg-error"
        :checked="value === 0"
        @input="$emit('input', 0)"
      />
    </label>

    <label
      v-if="$isGR"
      class="label border border-dashed rounded mb-2 px-4 py-2"
      :class="{ 'bg-warning-light border-warning': value === 0.25 }"
    >
      <span class="label-text">ربع ساعة</span>

      <input
        :value="0.25"
        type="radio"
        name="mokoth"
        class="radio radio-sm checked:bg-warning"
        :checked="value === 0.25"
        @input="$emit('input', 0.25)"
      />
    </label>

    <label
      class="label border border-dashed rounded mb-2 px-4 py-2"
      :class="{ 'bg-warning-light border-warning': value === 0.5 }"
    >
      <span class="label-text">نصف ساعة</span>

      <input
        :value="0.5"
        type="radio"
        name="mokoth"
        class="radio radio-sm checked:bg-warning"
        :checked="value === 0.5"
        @input="$emit('input', 0.5)"
      />
    </label>

    <label
      class="label border border-dashed rounded mb-2 px-4 py-2"
      :class="{ 'bg-success-light border-success': value == 1 }"
    >
      <span class="label-text">ساعة</span>

      <input
        :value="1"
        type="radio"
        name="mokoth"
        class="radio radio-sm checked:bg-success"
        :checked="value === 1"
        @input="$emit('input', 1)"
      />
    </label>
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
