<template>
  <div class="h-screen overflow-auto">
    <div class="container">
      <h1 class="text-slate-800 text-3xl text-center font-bold py-8">
        اختر المجموعة المطلوبة
      </h1>

      <div class="mb-8 flex justify-center gap-4">
        <div v-if="$store.getters['hasPermission']('access_centralized_entry')">
          <nuxt-link
            to="/entry"
            class="bg-primary text-white font-bold rounded-xl shadow-lg px-8 py-4 text-xl flex items-center gap-2 hover:bg-primary-focus transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 4v16m8-8H4"
              />
            </svg>
            إدخال مركزي
          </nuxt-link>
        </div>

        <div v-if="$store.getters['hasPermission']('access_points_management')">
          <nuxt-link
            to="/points-management"
            class="bg-accent text-white font-bold rounded-xl shadow-lg px-8 py-4 text-xl flex items-center gap-2 hover:bg-accent-focus transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 6v6m0 0v6m0-6h6m-6 0H6"
              />
            </svg>
            إدارة النقاط
          </nuxt-link>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-6">
        <nuxt-link
          :to="`/groups/${group.name}`"
          v-for="group in filteredGroups"
          :key="group.name"
        >
          <button
            class="block bg-white text-slate-600 font-bold rounded-xl shadow-md w-full py-6"
          >
            <span class="text-center text-xl">
              {{ group.slug }}
            </span>
          </button>
        </nuxt-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  validate({ store, redirect }) {
    const filteredGroups = store.getters["group/filteredGroups"];

    const user = store.state.user;

    // Ensure user object has an id before redirecting
    if (!user || !user.id) {
      return false;
    }

    // check if user has no access => go to his profile
    if (!filteredGroups.length) redirect(`/profile/${user.id}/repeats`);

    // check if user has access to only one group => go to that group
    if (filteredGroups.length === 1) {
      redirect(`/groups/${filteredGroups[0].name}`);
    }

    return true;
  },

  async fetch() {
    await this.$store.dispatch("session/list");
  },

  computed: {
    groups() {
      return this.$store.state.group.groups;
    },

    filteredGroups() {
      return this.$store.getters["group/filteredGroups"];
    },
  },
};
</script>
