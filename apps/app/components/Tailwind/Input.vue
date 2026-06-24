<template>
  <div :class="{ 'mb-6': margin }">
    <input
      :value="value"
      class="rounded-lg w-full px-4 outline-none transition-all"
      :class="{
        'h-12 text-lg': !dense,
        'py-2 text-sm': dense,
        [$props.bgColor]: true,
        'opacity-50 cursor-not-allowed': disabled,
      }"
      :placeholder="placeholder"
      :type="type"
      :disabled="disabled"
      v-bind="props"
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
    type: { type: String, default: "text" },
    errors: { type: Array, default: () => [] },
    dense: { type: Boolean, default: false },
    bgColor: { type: String, default: "bg-slate-200 focus:bg-gray-200" },
    margin: { type: Boolean, default: true },
    disabled: { type: Boolean, default: false },
  },

  computed: {
    props() {
      return {
        step: this.type === "number" ? "any" : undefined,
      };
    },
  },
};
</script>
