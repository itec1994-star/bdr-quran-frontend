<template>
  <div class="container">
    <div class="text-center text-2xl font-bold mb-4">نتيحة برنامجك</div>

    <div class="bg-white rounded-lg shadow p-4 mb-8">
      <ramadan-points-result :result="result" />
    </div>

    <ramadan-result-program-card :program="result.program" />

    <ramadan-result-new-pages-card :new-pages="result.new" />

    <ramadan-result-tikrar-pages-card :tikrar-pages="result.tikrar" />

    <ramadan-result-e-siam-card :esiam="result.e_siam" />

    <!-- <ramadan-result-bir-card :bir="result.bir" /> -->

    <div class="flex justify-center my-4">
      <nuxt-link :to="`/profile/${user.id}/ramadan`" class="btn btn-primary">
        بروفايل رمضان
      </nuxt-link>
    </div>
  </div>
</template>

<script>
import { createHelpers } from "vuex-map-fields";

// two way binding for vuex data
const { mapFields: mapRamadan } = createHelpers({
  getterType: "ramadan/getField",
  mutationType: "ramadan/updateField",
});

export default {
  computed: {
    user() {
      return this.$store.state.user || {};
    },

    ...mapRamadan(["result"]),
  },
};
</script>

<style></style>
