<template>
  <tailwind-select
    v-bind="$props"
    v-on="$listeners"
    :options="surahs"
    class="mb-6"
    placeholder="اختر السورة"
    searchable
    :value="value"
    :errors="errors"
    @change="$emit('input', $event)"
  ></tailwind-select>
</template>

<script>
import vSelect from "vue-select";
import "vue-select/dist/vue-select.css";

export default {
  extends: vSelect,

  props: {
    dir: { type: String, default: "rtl" },
    dense: { type: Boolean, default: false },
    errors: { type: Array, default: () => [] },
  },

  async fetch() {
    await this.$store.dispatch("surah/list");
  },

  computed: {
    surahs() {
      return this.$store.getters["surah/surahs"];
    },
  },
};
</script>

<style>
:root {
  --vs-search-input-bg: #f1f5f9;
  --vs-dropdown-option--active-bg: #009ef7;
  --vs-border-radius: 0.75rem;
  --vs-line-height: 42px;
  --vs-border-width: 0;
  --vs-controls-color: transparent;
  --vs-search-input-color: #94a3b8;
}
</style>
