<template>
  <div :class="{ 'mb-6': margin }">
    <textarea
      :value="value"
      class="rounded-xl bg-slate-200 text-slate-700 text-lg w-full p-4 outline-none focus:bg-gray-200 transition-all"
      :rows="rows"
      :placeholder="placeholder"
      @input="$emit('input', $event.target.value)"
    />

    <span v-if="errors.length" class="text-error">
      {{ errors[0] }}
    </span>
  </div>
</template>

<script>
export default {
  props: {
    value: { type: [String, Number], default: "" },
    placeholder: { type: String, default: "" },
    rows: { type: [String, Number], default: 3 },
    errors: { type: Array, default: () => [] },
    margin: { type: Boolean, default: true },
  },
};
</script>
