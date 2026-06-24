<template>
  <tailwind-select
    :value="value"
    placeholder="اختر التاريخ"
    :reduce="(date) => date.value"
    label="text"
    :options="$ramadanDays"
    class="mb-4"
    @input="$emit('input', $event)"
  ></tailwind-select>
</template>

<script>
export default {
  props: {
    value: { type: String, default: null },
  },
};
</script>

<style></style>
