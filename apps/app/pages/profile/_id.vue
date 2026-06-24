<template>
  <div class="h-screen overflow-auto" ref="profile-container">
    <div class="relative z-10 mb-[60px]">
      <nuxt-child class="h-full"></nuxt-child>
    </div>

    <profile-navigation-bottom />

    <transition name="slide">
      <add-achievements
        v-if="addAchievementDialog"
        v-model="addAchievementDialog"
      />

      <achievement-list
        v-if="studentAchievementDialog"
        v-model="studentAchievementDialog"
      />
    </transition>

    <div
      v-if="$config.enableAchievements"
      class="flex absolute z-0 bottom-0 left-0 right-0 bg-white rounded-t-xl shadow-xl"
    >
      <div class="w-1/4">
        <div class="flex justify-center items-center my-3">
          <img class="w-10" src="~/assets/images/bronze.png" />
          <div class="text-2xl text-bronze font-extrabold w-10">
            {{ user.achievements.bronze }}
          </div>
        </div>
      </div>
      <div class="w-1/4">
        <div class="flex justify-center items-center my-3">
          <img class="w-10" src="~/assets/images/silver.png" />
          <div class="text-2xl text-silver font-extrabold w-10">
            {{ user.achievements.silver }}
          </div>
        </div>
      </div>
      <div class="w-1/4">
        <div class="flex justify-center items-center my-3">
          <img class="w-10" src="~/assets/images/gold.png" />
          <div class="text-2xl text-gold font-extrabold w-10">
            {{ user.achievements.gold }}
          </div>
        </div>
      </div>
      <div class="w-1/4">
        <div class="flex justify-center items-center my-3">
          <img class="w-10 ml-1" src="~/assets/images/platinum.png" />
          <div class="text-2xl text-platinum font-extrabold w-10">
            {{ user.achievements.platinum }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import AddAchievements from "~/components/AddAchievements.vue";
export default {
  components: { AddAchievements },

  async validate({ params, store, $axios }) {
    // get permissions from store
    const permissions = store.getters["permissions"];

    // get userId from params
    const userId = params.id;

    // return true if user not changes
    if (userId == store.state.user.id) return true;

    try {
      // fetch the user
      const user = await $axios.$get(`/students/${userId}`);

      const canAccess = permissions.includes(user.group);

      if (canAccess) {
        store.commit("SET_USER", user);
        return true;
      }

      return false;
    } catch (error) {
      return false;
    }
  },

  async fetch() {
    this.userId = this.$route.params.id;
    const groupName = this.$store.state.user?.group;
    if (groupName) {
      await this.$store.dispatch("checkCircleTeacherForGroup", groupName);
    } else {
      await this.$store.dispatch("checkCircleTeacher");
    }
  },

  data: () => ({
    addAchievementDialog: false,
    studentAchievementDialog: false,
    studentAchievements: [],
  }),

  computed: {
    user() {
      return this.$store.state.user || {};
    },
  },

  watch: {
    addAchievementDialog() {
      this.$fetch();
    },
  },

  methods: {
    openAddAchievementDialog() {
      if (!this.$canAddRecord()) return;
      this.addAchievementDialog = true;
    },
  },
};
</script>

<style lang="scss">
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.5s ease-in-out;
}

.slide-enter,
.slide-leave-to {
  transform: translateY(100%);
}
</style>
