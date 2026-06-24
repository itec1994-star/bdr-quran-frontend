<template>
  <div class="fullscreen-modal" v-show="value">
    <div class="container pt-4">
      <div class="flex justify-between text-slate-500 mb-8">
        <div class="text-2xl font-bold">إضافة إنجاز جديد</div>

        <button @click="$emit('input', false)">
          <svg-icon icon="close"></svg-icon>
        </button>
      </div>

      <transition name="fade">
        <div key="1" v-if="status === 'list'">
          <tailwind-input placeholder="ابحث عن انجاز محدد" v-model="search" />

          <achievement-card
            v-for="(achievement, index) in filteredAchievements"
            :key="index"
            :name="achievement.name"
            :type="achievement.type"
            @click="showConfirm(achievement)"
          >
          </achievement-card>
        </div>

        <div
          key="2"
          v-else-if="status === 'confirm'"
          class="flex items-center justify-center flex-col"
        >
          <div class="text-slate-500 font-bold mb-6 mt-12">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="text-primary mx-auto h-24 w-24 mb-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            سيتم إضافة هذا الانجاز للطالب:
          </div>

          <achievement-card
            :name="activeAchievement.name"
            :type="activeAchievement.type"
            class="mb-6"
          >
          </achievement-card>

          <div class="text-slate-500 font-bold mb-6">
            ادخل عدد مرات تحقيق الانجاز
          </div>

          <div class="flex flex-wrap gap-3 justify-center mb-6">
            <!-- loop over 10 -->
            <button
              v-for="i in 10"
              :key="i"
              :disabled="loading"
              class="w-12 h-12 rounded shadow font-black"
              :class="(count === i && 'bg-accent text-white') || 'bg-slate-300'"
              @click="count = i"
            >
              {{ i }}
            </button>
          </div>

          <div class="flex w-full items-center justify-center">
            <button
              class="px-6 py-3 rounded-lg bg-slate-100 ml-6"
              @click="hideConfirm"
            >
              الرجوع
            </button>
            <button
              class="px-6 py-3 rounded-lg shadow-lg bg-primary text-white"
              :class="loading && 'opacity-50'"
              :disabled="loading"
              @click="assignAchievementToStudent"
            >
              إضافة الإنجاز
            </button>
          </div>
        </div>

        <div
          key="3"
          v-else-if="status === 'success'"
          class="flex items-center justify-center flex-col"
        >
          <misc-success />
        </div>
      </transition>
    </div>
  </div>
</template>

<script>
import notificationSound from "~/assets/sounds/success.mp3";

export default {
  props: {
    value: { type: Boolean, required: true },
  },

  data: () => ({
    search: "",
    loading: false,
    status: "list",
    activeAchievement: null,

    achievements: [],
    notificationSound,

    count: 1,
  }),

  async fetch() {
    this.achievements = await this.$axios.$get("achievements");
  },

  computed: {
    filteredAchievements() {
      return this.achievements.filter((achievement) => {
        return achievement.name.includes(this.search);
      });
    },
  },

  methods: {
    showConfirm(achievement) {
      this.status = "confirm";
      this.activeAchievement = achievement;
    },

    hideConfirm() {
      this.status = "list";
      this.activeAchievement = null;
    },

    async assignAchievementToStudent() {
      this.loading = true;

      const studentId = this.$route.params.id;
      await this.$axios.$post(
        `students/${studentId}/achievements/${this.activeAchievement.id}`,
        { count: this.count }
      );
      this.loading = false;

      this.playNotification();

      this.status = "success";

      this.$fetch()

      setTimeout(() => {
        this.$emit("input", false);
      }, 1000);
    },

    playNotification() {
      var audio = new Audio(this.notificationSound);
      audio.play();
    },
  },
};
</script>