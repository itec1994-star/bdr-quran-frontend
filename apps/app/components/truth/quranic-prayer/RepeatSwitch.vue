<template>
  <div class="my-4">
    <tailwind-switch v-model="_value"> هل صليت بتكرارك ؟ </tailwind-switch>
  </div>
</template>

<script>
import { createHelpers } from "vuex-map-fields";

// two way binding for vuex data
const { mapFields: mapTruth } = createHelpers({
  getterType: "truth/getField",
  mutationType: "truth/updateField",
});

export default {
  props: {
    repeats: { type: Array, default: () => [] },
  },

  computed: {
    ...mapTruth(["truth.quranic_prayer_pages"]),

    _value: {
      get() {
        return !(this.quranic_prayer_pages >= 0);
      },

      set(value) {
        value === true
          ? (this.quranic_prayer_pages = undefined)
          : (this.quranic_prayer_pages = 0);
      },
    },
  },
};
</script>

<style></style>
