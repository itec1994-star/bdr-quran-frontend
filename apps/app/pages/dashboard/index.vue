<template>
  <div
    dir="rtl"
    class="h-screen font-alexandria overflow-auto bg-slate-200 py-8"
  >
    <div class="text-3xl font-bold text-center text-slate-800 mb-6">
      فترات حفظ تجري حاليا
    </div>

    <div class="max-w-[750px] mx-auto rounded-xl bg-white shadow- px-12 py-6">
      <!-- loop over sessions -->
      <div v-if="loading">
        <dots-loader />
      </div>

      <div v-else-if="sessions.length > 0">
        <div
          v-for="session in sessions"
          :key="session.id"
          class="bg-slate-200 flex items-center rounded-lg p-4 mb-4"
        >
          <div class="flex gap-x-2 flex-grow">
            <div class="text-slate-800">
              مجموعة {{ $groupName(session.group, groups) }}
            </div>

            <div
              :class="{
                'text-success bg-success-light': session.status === 'active',
                'text-warning bg-warning-light': session.status === 'paused',
              }"
              class="text-xs px-4 py-1"
            >
              <template v-if="session.status === 'active'">
                تجري حالياً
              </template>
              <template v-if="session.status === 'paused'"> متوقفة </template>
            </div>
          </div>

          <div class="flex gap-x-2">
            <tailwind-view-dashboard-btn :id="session.id" />
          </div>
        </div>

        <div class="flex justify-center mt-8">
          <nuxt-link
            class="rounded-lg bg-primary text-white px-8 py-2"
            to="/dashboard/create"
          >
            إضافة فترة
          </nuxt-link>
        </div>
      </div>

      <div v-else class="text-center">
        <div class="text-gray-700 font-bold text-4xl mb-6">أوبس</div>

        <div class="text-gray-600 font-light text-3xl mb-12">
          يبدو انه لا توجد أي فترة حفظ تجري حالياً
        </div>

        <nuxt-link
          class="rounded-lg bg-primary text-white px-8 py-2"
          to="/dashboard/create"
        >
          إضافة فترة
        </nuxt-link>
      </div>
    </div>
  </div>
</template>

<script>
import { createHelpers } from "vuex-map-fields";

const { mapFields: mapSession } = createHelpers({
  getterType: "session/getField",
  mutationType: "session/updateField",
});

export default {
  layout: "empty",

  data: () => ({
    loading: false,
  }),

  async fetch() {
    this.loading = true;
    await this.$store.dispatch("session/list");
    this.loading = false;
  },

  computed: {
    ...mapSession(["sessions"]),

    groups() {
      return this.$store.state.group.groups;
    },
  },
};
</script>

<style></style>
