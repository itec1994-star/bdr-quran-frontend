<template>
  <span
    :class="{
      'text-error': number < 8,
      'text-warning': number >= 8 && number <= 12,
      'text-success': number > 12,
    }"
    >{{ convertNumberToText() }}</span
  >
</template>

<script>
export default {
  props: {
    number: { type: [Number, String], default: 0 },
  },

  methods: {
    convertNumberToText() {
      if (this.number === 0) return "لا شيء";
      else if (this.number === 1) return "ركعة";
      else if (this.number === 2) return "ركعتين";
      else if (this.number >= 3 && this.number <= 10)
        return `${this.number} ركعات`;
      else return `${this.number} ركعة`;
    },
  },
};
</script>

<style></style>
