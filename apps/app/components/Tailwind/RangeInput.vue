<template>
  <div>
    <input
      type="range"
      v-bind="$props"
      @input="$emit('input', $event.target.value)"
      class="range range-primary range-xs"
    />
    <div
      v-if="showLabels"
      class="w-full flex justify-between text-xs px-2 mb-4"
    >
      <span
        v-for="val in stepsArray"
        class="text-slate-500 font-bold"
        :key="val"
      >
        {{ val }}
      </span>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    min: { type: Number, default: 0 },
    max: { type: Number, default: 5 },
    step: { type: Number, default: 1 },
    value: { type: [Number, String], default: 0 },
    showLabels: { type: Boolean, default: false },
  },

  computed: {
    stepsArray() {
      let arr = [];

      for (let i = this.min; i <= this.max; i += this.step) arr.push(i);

      return arr;
    },
  },
};
</script>

<style></style>
