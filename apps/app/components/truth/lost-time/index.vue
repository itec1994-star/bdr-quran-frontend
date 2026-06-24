<template>
  <div>
    <div class="bg-white rounded shadow-lg p-4 mb-4">
      <div class="flex gap-x-1 mt-4">
        كم ساعة أضعت ؟

        <misc-time-to-text :time="hours" no-color class="text-error" />
      </div>

      <tailwind-range-input
        v-model.number="hours"
        :max="8"
        :step="0.25"
        class="mb-4"
      />

      <transition name="fade">
        <div v-if="hours">
          <label class="required mb-1">كيف ضاع وقتك؟</label>
          <validation-provider
            v-slot="{ errors }"
            name="التوصيف"
            rules="required"
            class="flex-grow"
          >
            <tailwind-input
              v-model="description"
              class="flex-grow mb-4"
              placeholder="كيف ضاع وقتك؟"
              :errors="errors"
              dense
            />
          </validation-provider>
        </div>
      </transition>
    </div>
  </div>
</template>

<script>
import { createHelpers } from "vuex-map-fields";
import { ValidationProvider } from "vee-validate";

// two way binding for vuex data
const { mapFields: mapTruth } = createHelpers({
  getterType: "truth/getField",
  mutationType: "truth/updateField",
});

export default {
  components: { ValidationProvider },

  computed: {
    ...mapTruth([
      "truth.truth_lost_time.hours",
      "truth.truth_lost_time.description",
    ]),
  },
};
</script>

<style></style>
