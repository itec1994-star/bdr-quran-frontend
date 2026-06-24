<template>
  <div>
    <dashboard-seventh-corner-item
      v-for="(record, index) in seventhCorner"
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
    ...mapGetters("session", ["seventhCorner"]),
  },

  methods: {
    getIndex(index) {
      if (index === 0) return 1;

      const prevIndex = this.getIndex(index - 1);

      if (
        this.seventhCorner[index - 1].total_pages ===
        this.seventhCorner[index].total_pages
      )
        return prevIndex;

      return prevIndex + 1;
    },
  },
};
</script>
