<template>
  <div class="bg-white rounded shadow-lg p-4 mb-4">
    <label class="mb-1">الفرائض</label>

    <tailwind-range-input v-model="faraed" :max="5" show-labels />

    <label class="mb-1">السنن</label>

    <tailwind-range-input
      v-model.number="sunan"
      :max="18"
      :step="2"
      show-labels
    />

    <hr class="border-t-2 border-dashed my-4" />

    <label class="mb-1">المكوث</label>

    <program-mokoth-radio-input v-model="mokoth" />

    <tailwind-switch v-model="bakarah"> بقرة </tailwind-switch>
    <tailwind-switch v-model="anaam"> انعام ويس </tailwind-switch>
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
  computed: {
    ...mapTruth([
      "truth.truth_normal_program.faraed",
      "truth.truth_normal_program.sunan",
      "truth.truth_normal_program.mokoth",
      "truth.truth_normal_program.bakarah",
      "truth.truth_normal_program.anaam",
    ]),
  },
};
</script>

<style></style>
