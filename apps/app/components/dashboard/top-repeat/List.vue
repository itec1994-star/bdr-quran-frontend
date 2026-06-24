<template>
  <div>
    <dashboard-top-repeat-item
      v-for="(record, index) in topRepeat"
      :key="record.id"
      :record="record"
      :index="getIndex(index)"
    />
  </div>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  computed: {
    ...mapGetters("session", ["topRepeat"]),
  },

  methods: {
    getIndex(index) {
      if (index === 0) return 1;

      const prevIndex = this.getIndex(index - 1);

      if (
        this.topRepeat[index - 1].total_pages ===
        this.topRepeat[index].total_pages
      )
        return prevIndex;

      return prevIndex + 1;
    },
  },
};
</script>
