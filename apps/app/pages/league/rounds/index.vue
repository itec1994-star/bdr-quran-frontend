<template>
  <div
    dir="rtl"
    class="h-screen font-alexandria overflow-auto bg-slate-200 py-8"
  >
    <div class="text-3xl font-bold text-center text-slate-800 mb-6">
      قائمة الجولات
    </div>

    <div class="max-w-[750px] mx-auto px-12 py-6">
      <!-- loop over rounds -->
      <div v-if="loading">
        <dots-loader />
      </div>

      <div v-else-if="rounds.length > 0">
        <div
          v-for="round in rounds"
          :key="round.id"
          class="bg-white flex items-center rounded-lg p-4 mb-4"
        >
          <div class="flex gap-x-2 flex-grow">
            <div class="text-slate-800">
              {{ round.name }}
            </div>

            <div
              :class="{
                'text-accent bg-accent-light': round.status === 'scheduled',
                'text-success bg-success-light': round.status === 'active',
                'text-slate-700 bg-slate-200': round.status === 'ended',
              }"
              class="text-xs px-4 py-1"
            >
              {{ round.status }}
            </div>
          </div>

          <div class="flex gap-x-2">
            <nuxt-link
              class="w-10 h-10 bg-accent text-accent rounded flex items-center justify-center bg-opacity-10"
              :to="`/league/rounds/${round.id}/preview`"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="w-6 h-6"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605"
                />
              </svg>
            </nuxt-link>

            <nuxt-link
              class="w-10 h-10 bg-primary text-primary rounded flex items-center justify-center bg-opacity-10"
              :to="`/league/rounds/${round.id}`"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="w-6 h-6"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10"
                />
              </svg>
            </nuxt-link>
          </div>
        </div>

        <div class="flex justify-center mt-8">
          <nuxt-link
            class="rounded-lg bg-primary text-white px-8 py-2"
            to="/league/rounds/create"
          >
            إضافة جولة
          </nuxt-link>
        </div>
      </div>

      <div v-else class="text-center">
        <div class="text-gray-700 font-bold text-4xl mb-6">أوبس</div>

        <div class="text-gray-600 font-light text-3xl mb-12">
          يبدو انه لا توجد أي جولة حالياً
        </div>

        <nuxt-link
          class="rounded-lg bg-primary text-white px-8 py-2"
          to="/league/rounds/create"
        >
          إضافة جولة
        </nuxt-link>
      </div>
    </div>
  </div>
</template>

<script>
import { createHelpers } from "vuex-map-fields";

const { mapFields: mapSession } = createHelpers({
  getterType: "round/getField",
  mutationType: "round/updateField",
});

export default {
  layout: "empty",

  data: () => ({
    loading: false,
  }),

  async fetch() {
    this.loading = true;

    await this.$store.dispatch("round/list");

    this.loading = false;
  },

  computed: {
    ...mapSession(["rounds"]),

    groups() {
      return this.$store.state.group.groups;
    },
  },
};
</script>

<style></style>
