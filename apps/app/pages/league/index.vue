<template>
  <div class="h-screen overflow-auto">
    <div class="container">
      <h1 class="text-slate-800 text-3xl text-center font-bold py-8">
        اختر المجموعة المطلوبة
      </h1>

      <div class="grid grid-cols-2 gap-6">
        <nuxt-link
          :to="`/league/standings/${group.name}`"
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

    // check if user has access to only one group => go to that group
    if (filteredGroups.length === 1) {
      redirect(`/league/standings/${filteredGroups[0].name}`);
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
