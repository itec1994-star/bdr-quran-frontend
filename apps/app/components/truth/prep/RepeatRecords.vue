<template>
  <div class="py-4">
    <div class="text-slate-600 mb-1">ادخل السور المكررة</div>

    <tailwind-select
      v-model="prep_repeat_records"
      placeholder="ادخل اسم السورة"
      :options="repeats"
      label="name"
      searchable
      multiple
      dense
      :disabled="disabled"
    />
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
    disabled: { type: Boolean, default: false },
  },

  computed: {
    ...mapTruth(["truth.prep_repeat_records"]),
  },
};
</script>

<style></style>
