<template>
  <div>
    <input
      type="date"
      :value="value"
      placeholder="اختر التاريخ"
      class="block w-full p-2 rounded-lg bg-slate-100 mb-4"
      @input="$emit('input', $event.target.value)"
    />

    <transition name="fade">
      <tailwind-error-alert v-if="errors[0]" class="mt-2">
        {{ errors[0] }}
      </tailwind-error-alert>
    </transition>
  </div>
</template>

<script>
export default {
  props: {
    value: { type: String, default: null },
    errors: { type: Array, default: () => [] },
  },
};
</script>

<style></style>
