<template>
  <transition name="fade">
    <div
      v-if="snackbar"
      class="absolute z-50 top-0 right-0 m-4 p-2 px-4 rounded-lg shadow-xl font-bold text-sm"
      :class="`bg-${snackType}-light text-${snackType}`"
    >
      <div class="flex justify-between">
        {{ message }}

        <!-- close icon -->
        <button class="text-slate-500 mr-5" @click="snackbar = false">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4"
            :class="`text-${snackType}`"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </div>
  </transition>
</template>

<script>
import { createHelpers } from "vuex-map-fields";

// two way binding for vuex data
const { mapFields } = createHelpers({
  getterType: "getField",
  mutationType: "updateField",
});

export default {
  computed: {
    ...mapFields(["snackbar", "snackType", "message"]),
  },

  watch: {
    snackbar(val) {
      if (val) {
        setTimeout(() => {
          this.snackbar = false;
        }, 3000);
      }
    },
  },
};
</script>

<style></style>
