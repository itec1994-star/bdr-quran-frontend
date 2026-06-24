<template>
  <div class="relative flex items-center justify-center gap-x-4">
    <div v-if="hasActions && $canAddRecord()">
      <tailwind-btn-icon
        v-if="isRunning"
        class="absolute left-0 -translate-y-1/2 top-1/2 bg-warning text-white"
        @click="pauseTimer"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M14.25 9v6m-4.5 0V9M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </tailwind-btn-icon>

      <tailwind-btn-icon
        v-else
        class="absolute left-0 -translate-y-1/2 top-1/2 bg-success text-white"
        @click="resumeTimer"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z"
        />
      </tailwind-btn-icon>

      <button
        class="w-9 h-9 absolute right-0 lg:right-auto lg:left-12 -translate-y-1/2 font-bold top-1/2 rounded-lg bg-primary text-white"
        @click="$emit('add')"
      >
        +5
      </button>
    </div>

    <div class="countdown text-5xl lg:text-9xl font-semibold">
      <span :style="`--value: ${seconds}`"></span>:
      <span :style="`--value: ${minutes}`"></span>
      <template v-if="hours">
        :<span :style="`--value: ${hours}`"></span
      ></template>
    </div>
  </div>
</template>

<script>
export default {
  filters: {
    pad(value) {
      return value.toString().padStart(2, "0");
    },
  },

  props: {
    duration: { type: Number, required: true },
    hasActions: { type: Boolean, default: false },
    autoStart: { type: Boolean, default: false },
  },

  data: () => ({
    hours: 0,
    minutes: 0,
    seconds: 0,
    intervalId: null,
    isRunning: false,
  }),

  computed: {
    // Timer is finished when all values are zero
    isFinished() {
      return this.hours === 0 && this.minutes === 0 && this.seconds === 0;
    },
  },

  created() {
    this.initCountDown();

    if (this.autoStart && !this.isFinished) {
      this.startTimer();
    }
  },

  beforeDestroy() {
    this.clearTimer();
  },

  watch: {
    duration() {
      this.initCountDown();
    },
  },

  methods: {
    clearTimer() {
      if (this.intervalId) {
        clearInterval(this.intervalId);
        this.intervalId = null;
      }
      this.isRunning = false;
    },

    initCountDown() {
      this.hours = Math.floor(this.duration / 3600);
      this.minutes = Math.floor((this.duration % 3600) / 60);
      this.seconds = this.duration % 60;
    },

    startTimer() {
      if (this.isFinished || this.isRunning) return;
      this.isRunning = true;
      this.intervalId = this.runTimer();
    },

    pauseTimer() {
      this.clearTimer();
      this.$emit("pause");
    },

    resumeTimer() {
      if (this.isFinished) return;
      this.isRunning = true;
      this.intervalId = this.runTimer();
      this.$emit("resume");
    },

    runTimer() {
      return setInterval(() => {
        if (this.seconds > 0) {
          this.seconds--;
        } else if (this.minutes > 0) {
          this.minutes--;
          this.seconds = 59;
        } else if (this.hours > 0) {
          this.hours--;
          this.minutes = 59;
          this.seconds = 59;
        }

        // Check if timer just finished (after decrement)
        if (this.isFinished) {
          this.clearTimer();
          this.$emit("end");
        }
      }, 1000);
    },
  },
};
</script>
