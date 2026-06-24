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

    <div class="rounded-lg shadow-lg bg-white p-4 mb-4">
      <div class="flex items-center gap-x-2">
        <div class="flex flex-col items-start flex-grow">
          <img
            src="~/assets/images/ticket.png"
            class="h-[50px] object-contain"
          />
        </div>

        <div class="flex flex-col items-end">
          <div class="text-4xl leading-tight text-info font-black mt-1">
            {{ stats.tickets | number("0,0") }}
          </div>
        </div>
      </div>
    </div>

    <!-- <div class="rounded-lg shadow-lg bg-white p-4 mb-4">
      <div class="flex items-center gap-x-2">
        <div class="flex flex-col items-start flex-grow">
          <img
            src="~/assets/images/truth/praying.png"
            class="h-12 mb-2 object-contain"
          />

          <div class="text-slate-700">التلاوة المجودة</div>
        </div>

        <div class="flex flex-col items-end">
          <div class="text-4xl leading-tight text-emerald-400 font-black">
            23
          </div>

          <div class="text-slate-500">صفحة</div>
        </div>
      </div>
    </div>

    <hr class="border-t-2 border-dashed my-4" />

    <div class="text-lg text-slate-800 font-bold mb-2">مسابقة التحضير</div>

    <div class="carousel max-w-full gap-x-4 mb-4">
      <div class="carousel-item">
        <div class="rounded-lg shadow-lg bg-teal-500 py-4 px-8">
          <div class="text-4xl font-black text-white">25</div>

          <div class="text-slate-100">صفحة جديد</div>
        </div>
      </div>

      <div class="carousel-item">
        <div class="rounded-lg shadow-lg bg-slate-700 py-4 px-8">
          <div class="text-4xl font-black text-white">230</div>

          <div class="text-slate-100">صفحة قديم</div>
        </div>
      </div>

      <div class="carousel-item">
        <div class="rounded-lg shadow-lg bg-violet-500 py-4 px-8">
          <div class="text-4xl font-black text-white">2320</div>

          <div class="text-slate-100">صفحة تكرار</div>
        </div>
      </div>
    </div> -->

    <tailwind-info-alert class="mb-6">
      احصائيات جديدة سيتم عرضها قريباً
    </tailwind-info-alert>

    <div class="grid mb-6">
      <nuxt-link
        class="bg-primary rounded-xl shadow-lg p-3"
        :to="`/profile/${user.id}/truth/create`"
      >
        <div class="text-center text-white font-medium text-xl">
          إضافة برنامج
        </div>
      </nuxt-link>
    </div>

    <div class="bg-white rounded-lg shadow-lg p-6 mb-32">
      <div class="text-slate-800 text-xl font-bold">السجل</div>

      <div class="mb-3">
        <small class="block text-slate-500">
          اضغط على التاريخ لاستعراض البرنامج
        </small>

        <small v-if="canEdit" class="block text-slate-500">
          اسحب نحو اليسار للتعديل أو الحذف
        </small>
      </div>

      <div v-for="(truth, index) in truthList" :key="index">
        <swipe-out>
          <template v-slot="{ close }">
            <div class="flex justify-between items-center" @click="close">
              <nuxt-link
                :to="`/profile/${user.id}/truth/${truth.id}`"
                class="text-slate-500 text-sm font-medium rounded"
              >
                {{ $dayjs(truth.date).format("dddd DD-MM") }}
              </nuxt-link>

              <div class="flex items-center gap-x-2">
                <div class="font-black text-info">
                  {{ truth.tickets }}
                </div>

                <img
                  src="~/assets/images/ticket.png"
                  class="h-[30px] object-contain"
                />
              </div>
            </div>
          </template>

          <template v-if="canEdit" #right="{ close }">
            <tailwind-delete-btn @click="deleteTruth(truth.id, close)" />

            <tailwind-edit-btn
              @click="$router.push(`/profile/${user.id}/truth/${truth.id}`)"
            />
          </template>
        </swipe-out>

        <div class="border-t border-dashed border-slate-300 my-2"></div>
      </div>
    </div>
  </div>
</template>

<script>
import { sumBy } from "lodash";
import { SwipeOut } from "vue-swipe-actions";
import "vue-swipe-actions/dist/vue-swipe-actions.css";

import { createHelpers } from "vuex-map-fields";

// two way binding for vuex data
const { mapFields: mapTruth } = createHelpers({
  getterType: "truth/getField",
  mutationType: "truth/updateField",
});

export default {
  components: { SwipeOut },

  data: () => ({
    loading: false,
  }),

  async fetch() {
    this.loading = true;

    const userId = this.$route.params.id;

    await this.$store.dispatch("truth/listByStudent", userId);

    this.loading = false;
  },

  computed: {
    user() {
      return this.$store.state.user || {};
    },

    ...mapTruth(["truthList", "stats"]),

    canEdit() {
      const hasEditAccess =
        this.$route.params.id == this.$cookies.get("user")?.id;

      return this.$canAddRecord() || hasEditAccess;
    },
  },

  methods: {
    async deleteTruth(id, close) {
      try {
        await this.$store.dispatch("truth/delete", id);

        close();

        this.$fetch();
      } catch (error) {}
    },
  },
};
</script>

<style></style>
