<template>
  <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
    <dashboard-zero-item
      v-for="log in zero"
      :key="log.record_id || log.id"
      :log="log"
    />
  </div>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  computed: {
    ...mapGetters("session", ["zero"]),
  },
};
</script>

<style></style>
