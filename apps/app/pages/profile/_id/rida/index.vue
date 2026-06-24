<template>
  <div class="mx-6">
    <misc-rida-background />

    <div class="flex items-center gap-x-5 py-8">
      <img
        class="rounded-xl w-14 shadow-xl bg-transparent"
        :src="`https://api.evally.net/${user.image}`"
      />

      <div class="text-2xl text-slate-700 flex-grow font-extrabold">
        {{ user.name }}
      </div>

      <nuxt-link to="/rida-faq">
        <floating-faq />
      </nuxt-link>
    </div>

    <div class="text-center font-semibold text-rida mb-1">متوسط التقييم</div>

    <rida-mark-bar :mark="averageMark" class="mb-14" />

    <div class="grid grid-cols-2 gap-8">
      <div class="col-span-1">
        <div class="text-center font-semibold">عدد المواقف</div>

        <pie-chart
          chart-id="category_counts"
          :labels="Object.keys(studentData?.category_counts || {})"
          :items="Object.values(studentData?.category_counts || {})"
        />
      </div>

      <div class="col-span-1">
        <div class="text-center font-semibold">مجموع النقاط</div>

        <pie-chart
          chart-id="category_sum"
          :labels="Object.keys(studentData?.category_sum || {})"
          :items="Object.values(studentData?.category_sum || {})"
        />
      </div>
    </div>

    <div class="bg-white rounded-lg shadow-lg p-4 mb-4">
      <div class="text-center font-semibold mb-2">توزع المواقف</div>

      <div class="flex justify-center items-center gap-x-4">
        <div class="text-success text-3xl font-bold text-center">
          + {{ studentData.positive_record_count }}
          <div class="text-sm font-light">إيجابي</div>
        </div>

        <div class="w-[1px] h-[60px] bg-slate-400"></div>

        <div class="text-error text-3xl font-bold text-center">
          - {{ studentData.negative_record_count }}
          <div class="text-sm font-light">سلبي</div>
        </div>
      </div>
    </div>

    <tailwind-info-alert class="mb-6">
      احصائيات وتفاصيل جديدة سيتم عرضها قريباً
    </tailwind-info-alert>

    <!-- <div
      class="bg-white flex flex-col items-center rounded-xl shadow-lg text-center p-8 mb-6"
    >
      <div class="text-6xl font-bold text-rida">
        {{ (studentData.total_points || 0) | number("0,0") }}
      </div>

      <div class="text-2xl font-light text-rida">نقاط رضا</div>
    </div> -->

    <div class="grid grid-cols-2 gap-x-6 mb-6">
      <nuxt-link
        class="col-span-2 bg-rida rounded-xl shadow-lg p-6"
        :to="`/profile/${user.id}/rida/create`"
      >
        <div class="text-center text-white font-medium text-xl">
          إضافة برنامج رضا
        </div>
      </nuxt-link>
    </div>

    <div class="bg-white rounded-xl shadow-lg p-8 mb-32">
      <div class="text-xl text-slate-800 font-bold">السجل</div>

      <small class="block text-slate-500 mb-3">
        اسحب نحو اليسار للتعديل او الحذف
      </small>

      <template v-for="(rida, index) in studentData.reda_records">
        <swipe-out :key="index">
          <template v-slot="{ close }">
            <div @click="close">
              <div class="flex items-center justify-between mb-1">
                <span
                  class="bg-slate-100 text-slate-500 text-sm font-medium rounded px-4 mx-2"
                >
                  {{ $dayjs(rida.date).format("dddd DD-MM") }}
                </span>

                <div
                  class="text-lg font-bold"
                  :class="rida.total_points > 0 ? 'text-rida' : 'text-error'"
                >
                  {{ rida.total_points }}
                </div>
              </div>
            </div>
          </template>

          <template #right="{ close }">
            <tailwind-edit-btn
              @click="$router.push(`/profile/${user.id}/rida/${rida.date}`)"
            />

            <tailwind-delete-btn
              @click="deleteRidaRecord(rida, close)"
              class="mb-0"
            ></tailwind-delete-btn>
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

const { mapFields: mapRida } = createHelpers({
  getterType: "rida/getField",
  mutationType: "rida/updateField",
});

export default {
  components: { SwipeOut },

  data: () => ({
    loading: false,
  }),

  async fetch() {
    this.loading = true;

    const userId = this.$route.params.id;

    await this.$store.dispatch("rida/listByStudent", userId);

    this.loading = false;
  },

  computed: {
    ...mapRida(["studentData"]),

    user() {
      return this.$store.state.user || {};
    },

    averageMark() {
      const records = this.studentData.reda_records?.length;

      if (!records) return 0;
      return (this.studentData?.total_points || 0) / records;
    },
  },

  methods: {
    async deleteRidaRecord(rida, close) {
      try {
        await this.$store.dispatch("rida/delete", rida.date);

        close();

        this.$fetch();
      } catch (error) {}
    },
  },
};
</script>

<style></style>
