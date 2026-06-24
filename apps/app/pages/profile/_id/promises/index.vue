<template>
  <div class="mx-6">
    <div class="flex items-center justify-between gap-x-5 py-8">
      <div class="text-2xl text-slate-800 flex-grow font-extrabold">
        {{ user.name }}
      </div>

      <img
        class="rounded-xl w-14 shadow-xl bg-transparent"
        :src="`https://api.evally.net/${user.image}`"
      />
    </div>

    <div class="grid grid-cols-2 gap-x-4 mb-6">
      <nuxt-link
        class="bg-primary rounded-xl shadow-lg p-4"
        :to="`/profile/${user.id}/promises/create`"
      >
        <div class="text-center text-white font-medium text-lg">
          إضافة وعد جديد
        </div>
      </nuxt-link>

      <button
        class="bg-info rounded-xl shadow-lg p-4"
        @click="
          $router.push({
            name: 'profile-id-promises-leaderboard',
            params: { id: user.id },
          })
        "
      >
        <div class="text-center text-white font-medium text-lg">
          استعراض الاوائل
        </div>
      </button>
    </div>

    <div class="bg-white rounded-xl shadow-lg p-8 mb-32">
      <div class="text-xl text-slate-800 font-bold">الوعود</div>

      <small class="block text-slate-500 mb-4">
        اضفط على العنوان لعرض التقدم<br />
        اسحب نحو اليسار للتعديل أو الحذف
      </small>

      <template v-for="(promise, index) in promises">
        <swipe-out :key="index">
          <template v-slot="{ close }">
            <div @click="close">
              <div
                class="font-semibold text-primary cursor-pointer mb-1"
                @click="
                  $router.push(
                    `/profile/${user.id}/promises/${promise.id}/done`
                  )
                "
              >
                {{ promise.content }}
              </div>

              <div class="flex items-center justify-between gap-x-4">
                <div class="flex-grow max-w-[500px]">
                  <promises-mini-progress-bar
                    :completed="promise.checked_items_count"
                    :total="getTotalDays(promise)"
                  />
                </div>

                <div class="text-slate-600">
                  {{ promise.checked_items_count }}/{{ getTotalDays(promise) }}
                  يوم
                </div>
              </div>
            </div>
          </template>

          <template #right="{ close }">
            <tailwind-delete-btn
              @click="deletePromise(promise, close)"
              class="mb-0"
            ></tailwind-delete-btn>
            <tailwind-edit-btn
              class="mb-0"
              @click="
                $router.push(`/profile/${user.id}/promises/${promise.id}`)
              "
            ></tailwind-edit-btn>
          </template>
        </swipe-out>

        <div
          :key="(index + 1) * -1"
          class="border-t border-dashed border-slate-300 my-2"
        ></div>
      </template>
    </div>
  </div>
</template>

<script>
import { createHelpers } from "vuex-map-fields";
import { SwipeOut } from "vue-swipe-actions";
import "vue-swipe-actions/dist/vue-swipe-actions.css";
import dayjs from "dayjs";

const { mapFields: mapPromise } = createHelpers({
  getterType: "promise/getField",
  mutationType: "promise/updateField",
});

export default {
  components: { SwipeOut },

  data: () => ({
    loading: false,
  }),

  async fetch() {
    this.loading = true;
    const userId = this.$route.params.id;
    await this.$store.dispatch("promise/list", userId);
    this.loading = false;
  },

  computed: {
    ...mapPromise(["promises"]),

    user() {
      return this.$store.state.user || {};
    },
  },

  methods: {
    getTotalDays(promise) {
      if (!promise?.start_date) return 0;
      const startDate = dayjs(promise.start_date);
      const today = dayjs();
      return Math.ceil(today.diff(startDate, "day", true));
    },

    async deletePromise(promise, close) {
      try {
        await this.$store.dispatch("promise/destroy", {
          studentId: this.user.id,
          promiseId: promise.id,
        });

        close();

        this.$fetch();
      } catch (error) {
        console.error(error);
      }
    },
  },
};
</script>

<style></style>
