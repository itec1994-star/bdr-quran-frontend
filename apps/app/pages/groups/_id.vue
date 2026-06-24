<template>
  <div class="p-3 h-screen overflow-auto mb-12">
    <div class="flex items-center justify-between">
      <h1
        class="text-primary text-3xl text-center font-bold py-6"
        :class="{ 'text-start': activeSessionId }"
      >
        مجموعة {{ $groupName($route.params.id, groups) }}
      </h1>

      <div class="flex-grow"></div>

      <tailwind-view-dashboard-btn
        v-if="activeSessionId"
        :id="activeSessionId"
      />
    </div>

    <div class="mb-12">
      <repeat-student-list v-if="activeTab === 'repeats'" />

      <ramadan-student-list v-if="activeTab === 'ramadan'" />

      <salah-nabi-green-hearts v-else-if="activeTab === 'silah'" />
    </div>

    <groups-navigation-bottom v-model="activeTab" />
  </div>
</template>

<script>
import { mapGetters, mapState } from "vuex";
import GroupPrograms from "~/components/groups/GroupPrograms.vue";

export default {
  components: { GroupPrograms },
  validate({ params, store }) {
    // get permissions from store
    const permissions = store.getters["permissions"];

    // get group name from routes
    const group = params.id;

    // check if user has permission to view this group
    return permissions.includes(group);
  },

  data: () => ({
    loading: false,

    activeSessionId: undefined,

    activeTab: "repeats",
  }),

  async fetch() {
    this.loading = true;

    this.activeSessionId = this.$store.state.session.sessions.find(
      (session) => session.group === this.$route.params.id
    )?.id;

    await this.$store.dispatch("checkCircleTeacherForGroup", this.$route.params.id);

    this.loading = false;
  },

  computed: {
    ...mapGetters("session", ["sessionIdForGroup"]),
    ...mapState(["isCircleTeacher"]),

    groups() {
      return this.$store.state.group.groups;
    },
  },
};
</script>

<style>
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.5s ease-in-out;
}

.slide-enter,
.slide-leave-to {
  transform: translateY(100%);
}
</style>
