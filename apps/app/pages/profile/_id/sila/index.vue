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

    <div
      class="bg-white flex flex-col items-center rounded-xl shadow-lg text-center p-8 mb-6"
    >
      <div class="text-6xl font-bold text-success">
        {{ (average || 0) | number("0,0") }}
      </div>

      <div class="text-2xl font-light text-success">وسطي علامة صلة</div>
    </div>

    <div class="grid grid-cols-2 gap-x-6 mb-6">
      <nuxt-link
        class="bg-success rounded-xl shadow-lg p-6"
        :to="`/profile/${user.id}/sila/create`"
      >
        <div class="text-center text-white font-medium text-xl">
          إضافة برنامج صلة
        </div>
      </nuxt-link>

      <button
        class="bg-info rounded-xl shadow-lg p-6"
        @click="
          $router.push({
            name: 'profile-id-sila-leaderboard',
            params: { id: user.id },
          })
        "
      >
        <div class="text-center text-white font-medium text-xl">
          استعراض الاوائل
        </div>
      </button>
    </div>

    <div class="bg-white rounded-xl shadow-lg p-8 mb-32">
      <div class="text-xl text-slate-800 font-bold">السجل</div>

      <small class="block text-slate-500 mb-3">
        اسحب نحو اليسار للتعديل أو الحذف
      </small>

      <tailwind-info-alert
        class="border border-dashed border-primary p-3 rounded-lg text-primary bg-primary-light mb-6"
      >
        يمكنك إضافة برنامج واحد فقط في اليوم
      </tailwind-info-alert>

      <template v-for="(sila, index) in list">
        <swipe-out :key="index">
          <template v-slot="{ close }">
            <div class="flex items-center justify-between" @click="close">
              <div class="text-lg font-bold text-success">
                {{ sila.points }}
              </div>

              <span
                class="bg-slate-100 text-slate-500 text-sm font-medium rounded px-4 mx-2"
              >
                {{ sila.date }}
              </span>
            </div>
          </template>

          <template #right="{ close }">
            <tailwind-delete-btn
              @click="deleteSila(sila, close)"
              class="mb-0"
            ></tailwind-delete-btn>
            <tailwind-edit-btn
              class="mb-0"
              @click="$router.push(`/profile/${user.id}/sila/${sila.id}`)"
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

const { mapFields: mapSilaProgram } = createHelpers({
  getterType: "sila-program/getField",
  mutationType: "sila-program/updateField",
});

export default {
  components: { SwipeOut },

  data: () => ({
    loading: false,
  }),

  async fetch() {
    this.loading = true;

    const userId = this.$route.params.id;

    await this.$store.dispatch("sila-program/listByStudent", userId);

    this.loading = false;
  },

  computed: {
    ...mapSilaProgram(["programs.list", "programs.average"]),

    user() {
      return this.$store.state.user || {};
    },
  },

  methods: {
    async deleteSila(sila, close) {
      try {
        await this.$store.dispatch("sila-program/delete", sila.id);

        close();

        this.$fetch();
      } catch (error) {}
    },
  },
};
</script>

<style></style>
