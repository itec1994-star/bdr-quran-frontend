<template>
  <div class="bg-slate-200 py-6 min-h-screen">
    <div class="text-3xl font-bold text-center text-slate-800 mb-4">
      تكرارات {{ user.name }}
    </div>

    <transition name="fade">
      <misc-cards-placeholder v-if="loading"></misc-cards-placeholder>

      <div class="container" v-else>
        <div class="text-xl font-medium text-slate-800 mb-1">
          تكرار سورة {{ repeatRecords[0].name || "..." }}
        </div>
        <div class="text-slate-500 mb-4">
          <template v-if="$canAddRecord()">
            اسحب نحو اليسار لتعديل او حذف تكرار
          </template>

          <template v-else>
            إذا أردت إضافة تكرار .. قم بإخبار الاستاذ المشرف
          </template>
        </div>

        <ol class="relative border-r border-gray-300">
          <repeat-details-card
            v-for="record in repeatRecords"
            :key="record.id"
            :record="record"
          />
        </ol>
      </div>
    </transition>
  </div>
</template>

<script>
import { createHelpers } from "vuex-map-fields";

// two way binding for vuex data
const { mapFields: mapRepeatRecord } = createHelpers({
  getterType: "repeat-record/getField",
  mutationType: "repeat-record/updateField",
});

export default {
  data: () => ({
    loading: false,
  }),

  // fetch
  async fetch() {
    this.loading = true;
    // get user id from route params
    this.userId = this.$route.params.id;
    this.surahId = this.$route.params.surah_id;

    await this.$store.dispatch("repeat-record/list");

    this.loading = false;
  },

  computed: {
    user() {
      return this.$store.state.user || {};
    },

    ...mapRepeatRecord(["surahId", "repeatRecords"]),
    // ...mapGetters("repeat", "ss"),
  },
};
</script>

<style></style>
