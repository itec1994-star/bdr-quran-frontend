<template>
  <div class="fullscreen-modal" v-show="value">
    <div class="container pt-4">
      <div class="flex justify-between text-slate-500 mb-8">
        <div class="text-2xl font-bold">قائمة الإنجازات</div>

        <button @click="$emit('input', false)">
          <svg-icon icon="close"></svg-icon>
        </button>
      </div>

      <tailwind-alert v-if="$canAddRecord()">
        اسحب الانجاز نحو اليسار ليظهر لك خيار الحذف
      </tailwind-alert>

      <transition name="fade">
        <dots-loader v-if="loading" />

        <swipe-list
          v-else
          ref="list"
          :items="studentAchievements"
          item-key="name"
          @swipeout:click="close"
        >
          <template v-slot="{ item }">
            <achievement-card
              :name="item.name"
              :type="item.type"
              :items="item.items"
            >
            </achievement-card>
          </template>

          <template v-if="$canAddRecord()" v-slot:right="{ item }">
            <button
              class="mb-4 ml-4 flex items-center"
              @click="decreaseAchievement(item)"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-6 w-6 text-error"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </button>
          </template>
        </swipe-list>
      </transition>
    </div>
  </div>
</template>

<script>
import { orderBy, groupBy, forOwn } from "lodash";
import { SwipeList } from "vue-swipe-actions";
import "vue-swipe-actions/dist/vue-swipe-actions.css";

export default {
  components: { SwipeList },
  props: {
    value: { type: Boolean, required: true },
  },

  data: () => ({
    studentId: null,
    loading: false,

    studentAchievements: [],
  }),

  async fetch() {
    this.loading = true;

    this.studentId = this.$route.params.id;

    this.studentAchievements = [];

    let studentAchievements = await this.$axios.$get(
      `students/${this.studentId}/achievements`
    );

    // sort achievements by date
    studentAchievements = groupBy(
      orderBy(studentAchievements, ["pivot.date"], ["desc"]),
      "name"
    );

    forOwn(studentAchievements, (val, key) => {
      this.studentAchievements.push({
        name: key,
        type: val[0].type,
        achievement_id: val[0].pivot.achievement_id,
        items: val,
      });
    });

    this.loading = false;
  },

  methods: {
    close(item) {
      //get index of item
      const index = this.studentAchievements.findIndex(
        (achievement) => achievement.id === item.id
      );

      if (index > -1) {
        this.$refs.list.closeActions(index);
      }
    },

    async decreaseAchievement(item) {
      await this.$axios.$put(
        `students/${this.studentId}/achievements/${item.achievement_id}`
      );

      this.$fetch();
    },
  },
};
</script>

<style></style>
