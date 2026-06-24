<template>
  <transition-group
    name="slide"
    mode="out-in"
    class="news-crawl"
    ref="newsCrawl"
  >
    <div
      v-for="news in allLogData"
      :key="news.name"
      :style="{ transform: `translateX(${offset}%)` }"
      class="news-item"
    >
      {{ news.name }}
    </div>
  </transition-group>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  data: () => ({
    index: 0,
    offset: 0,
    allLogData: [
      { name: "البقرة 1" },
      { name: "البقرة 2" },
      { name: "البقرة 3" },
    ],
  }),

  computed: {
    ...mapGetters("session", ["allLog"]),
  },

  methods: {
    next() {
      if (this.index === this.allLogData.length - 1) this.index = 0;
      else this.index++;

      this.offset = this.index * -100;
    },
  },

  mounted() {
    setInterval(() => {
      this.next();
    }, 3000);
  },
};
</script>

<style lang="scss">
.news-crawl {
  @apply fixed top-0 inset-x-0 bg-slate-800 h-[50px] overflow-hidden flex px-4 text-white;
}

.news-item {
  width: 100%;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.slide-enter-active,
.slide-leave-active {
  transition: transform 0.5s;
}

.slide-enter,
.slide-leave-to {
  transform: translateX(100%);
}
</style>
