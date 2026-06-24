<template>
  <div>
    <v-select
      v-bind="$props"
      v-on="$listeners"
      :style="{ '--vs-line-height': dense ? '26px' : '42px' }"
    >
      <template #open-indicator="{ attributes }">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="text-gray-400"
          :class="dense ? 'h-4 w-4' : 'h-6 w-6'"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
          v-bind="attributes"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </template>

      <template #no-options> لا يوجد نتائج في القائمة </template>
    </v-select>

    <span v-if="errors.length" class="text-error">
      {{ errors[0] }}
    </span>
  </div>
</template>

<script>
import vSelect from "vue-select";
import "vue-select/dist/vue-select.css";

export default {
  extends: vSelect,

  props: {
    dir: { type: String, default: "rtl" },
    searchable: { type: Boolean, default: false },
    errors: { type: Array, default: () => [] },
    dense: { type: Boolean, default: false },
  },
};
</script>

<style>
:root {
  --vs-search-input-bg: #f1f5f9;
  --vs-selected-bg: #fff;
  --vs-dropdown-option--active-bg: #009ef7;
  --vs-border-radius: 0.5rem;
  --vs-line-height: 42px;
  --vs-border-width: 0;
  --vs-controls-color: transparent;
  --vs-search-input-color: #94a3b8;
  --vs-dropdown-option-padding: 6px 20px;
}
</style>
