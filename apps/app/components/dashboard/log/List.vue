<template>
  <div
    class="fixed bottom-0 right-0 w-full bg-white"
    style="box-shadow: 0 0 30px rgba(0, 0, 0, 0.1)"
  >
    <Transition name="fade">
      <div v-if="breakingNews" class="bg-error text-white w-full p-4 lg:p-8">
        <div class="flex items-center gap-x-8">
          <div class="text-4xl font-extrabold">عاجل</div>

          <div class="w-[2px] h-[4rem] -my-8 bg-white"></div>

          <div class="text-2xl">
            سمع
            <strong>
              {{ breakingNewsLog?.student?.name }}
              {{ breakingNewsLog.new_pages }}
            </strong>
            صفحات جديد
          </div>
        </div>
      </div>
    </Transition>

    <div
      class="log-news animated px-4 lg:px-8"
      :style="`--speed: ${speed}s`"
      ref="news"
    >
      <template v-for="(log, index) in allLog">
        <dashboard-log-item :key="log.record_id || log.id" :log="log" />

        <svg
          :key="index"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="1.5"
          stroke="currentColor"
          class="w-3 h-3 text-slate-500"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M5.25 8.25h15m-16.5 7.5h15m-1.8-13.5l-3.9 19.5m-2.1-19.5l-3.9 19.5"
          />
        </svg>
      </template>
    </div>

    <tailwind-modal v-model="celebrationDialog" modalClasses="lg:min-w-[800px]">
      <div class="text-center p-16">
        <div class="text-7xl font-extrabold text-info mb-16">مبارك</div>

        <div class="text-4xl text-slate-800">
          انهى <strong>{{ celebratedStudent?.name }}</strong> ركن السبعة بنجاح!
          🎉
        </div>
      </div>
    </tailwind-modal>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import breakingSound from "~/assets/sounds/breaking.mp3";
import notificationSound from "~/assets/sounds/achievement.mp3";
import updateSound from "~/assets/sounds/update.wav";

export default {
  data: () => ({
    breakingNews: false,
    breakingNewsLog: {},

    celebrationDialog: false,
    celebratedStudent: {},

    breakingSound,
    notificationSound,
    updateSound,
  }),

  computed: {
    ...mapGetters("session", ["allLog"]),

    speed() {
      return this.allLog.length <= 4 ? 0 : this.allLog.length * 7;
    },
  },

  watch: {
    allLog() {
      // get the last item in the allLog
      // the repeat logs are sorted by date descending
      // so the first item in the array is the last item added
      const lastLog = this.allLog?.[0];
      // check if there is log.total = 7  and updated in the last minute
      if (lastLog?.total === 7) this.celebrate(lastLog);
      else if (lastLog?.new_pages) this.showBreakingNews(lastLog);
      else this.playUpdateSound();
    },
  },

  methods: {
    celebrate(lastLog) {
      this.celebrationDialog = true;
      this.celebratedStudent = lastLog.student;
      this.$confetti.start();
      const audio = new Audio(this.notificationSound);
      audio.play();

      setTimeout(() => {
        this.$confetti.stop();
        this.celebrationDialog = false;
        this.celebratedStudent = lastLog;
      }, 15000);
    },

    showBreakingNews(lastLog) {
      this.breakingNews = true;
      this.breakingNewsLog = lastLog;

      const audio = new Audio(this.breakingSound);

      audio.play();

      setTimeout(() => {
        this.breakingNews = false;
      }, 15000);
    },

    playUpdateSound() {
      const audio = new Audio(this.updateSound);
      audio.play();
    },
  },

  updated() {
    // restart ref.news animation "start from beginning"
    this.$refs.news.classList.remove("animated");
    void this.$refs.news.offsetWidth;
    this.$refs.news.classList.add("animated");
  },
};
</script>

<style lang="scss">
.log-news {
  @apply overflow-hidden flex items-center gap-x-8 z-50;
}

.animated {
  animation: swipe var(--speed) linear infinite backwards;
}

@keyframes swipe {
  0% {
    transform: translate(-100vw);
  }

  100% {
    transform: translate(100%);
  }
}
</style>
