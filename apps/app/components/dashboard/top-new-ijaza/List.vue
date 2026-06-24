<template>
  <div>
    <dashboard-top-new-item
      v-for="(record, index) in topNewIjaza"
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
    ...mapGetters("session", ["topNewIjaza"]),
  },

  methods: {
    getIndex(index) {
      if (index === 0) return 1;

      const prevIndex = this.getIndex(index - 1);

      if (this.topNewIjaza[index - 1].points === this.topNewIjaza[index].points)
        return prevIndex;

      return prevIndex + 1;
    },
  },
};
</script>
