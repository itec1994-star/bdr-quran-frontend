<template>
  <div>
    <div class="text-slate-600 mb-1">ادخل السور المكررة</div>

    <tailwind-select
      v-model="quranic_prayer_repeat_records"
      placeholder="ادخل اسم السورة"
      :options="repeats"
      label="name"
      searchable
      multiple
      dense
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
  },

  computed: {
    ...mapTruth(["truth.quranic_prayer_repeat_records"]),
  },
};
</script>

<style></style>
