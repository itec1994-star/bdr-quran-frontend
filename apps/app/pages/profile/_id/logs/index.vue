<template>
  <div class="bg-slate-100 py-6">
    <div class="text-3xl font-bold text-center text-slate-800 mb-6">
      سجل الحفظ - {{ user.name }}
    </div>

    <div class="container">
      <!-- <div class="filter-switch">
        <button
          class="filter-switch-btn"
          :class="activeTab === 'hifz' && 'active'"
          @click="activeTab = 'hifz'"
        >
          جديد
        </button>

        <button
          class="filter-switch-btn"
          :class="activeTab === 'repeat' && 'active'"
          @click="activeTab = 'repeat'"
        >
          تكرار
        </button>
      </div> -->

      <misc-cards-placeholder v-if="loading"></misc-cards-placeholder>
      <misc-cards-placeholder v-if="loading"></misc-cards-placeholder>

      <template v-else>
        <div class="flex items-center justify-between gap-x-4 mb-6">
          <div class="flex-grow-1" />

          <tailwind-create-btn
            v-if="$canAddRecord() && !seventhIssue && !redIssue"
            class="text-center whitespace-nowrap mr-2"
            @click="() => openHifzModal()"
          >
            إضافة إنتاج
          </tailwind-create-btn>
        </div>

        <tailwind-error-alert v-if="seventhIssue">
          لا يمكن إضافة أي سورة حتى انهاء ركن الـ 7 لجميع السور. يرجى التحقق من
          صفحة التكرار
        </tailwind-error-alert>

        <tailwind-error-alert v-else-if="redIssue">
          لا يمكن إضافة إنتاج جديد حتى معالجة السور الحمراء: {{ redRestrictionPercentage }}%
        </tailwind-error-alert>

        <template v-if="current.surah">
          <tailwind-error-alert v-if="progress > 100">
            صفحات الجديد المسجلة أكثر من صفحات السورة ! يرجى تصحيح الخطأ أو
            مراجعة مسؤول الاحصائيات
          </tailwind-error-alert>

          <tailwind-error-alert v-if="lastNewPageDate > 30">
            لم تسمع أي صفحة جديدة منذ أكثر من شهر!
          </tailwind-error-alert>

          <tailwind-warning-alert v-else-if="lastNewPageDate > 14">
            لم تسمع أي صفحة جديدة منذ أكثر من اسبوعين!
          </tailwind-warning-alert>

          <div
            class="flex items-center font-medium text-xl text-slate-600 mb-1"
          >
            <div class="flex flex-col flex-grow">
              {{ current.surah }}
              <span class="text-sm text-gray-400"> السورة الحالية </span>
            </div>

            <div class="flex flex-col items-end">
              <span class="mr-1">
                <span
                  class="font-bold"
                  :class="progress > 100 ? 'text-error' : 'text-success'"
                >
                  {{ current.pages }}
                </span>
                / {{ currentSurahPages }}
              </span>
              <span class="text-sm text-gray-400"> الصفحات المسمعة </span>
            </div>
          </div>

          <div class="w-full bg-slate-300 rounded-full h-2.5 mb-8">
            <div
              class="h-2.5 rounded-full"
              :class="progressColor"
              :style="`width: ${Math.min(progress, 100)}%`"
            ></div>
          </div>
        </template>

        <tailwind-warning-alert v-else class="font-medium">
          الطالب لم يسمع جديد منذ مدة طويـــــــلة!
        </tailwind-warning-alert>

        <ol class="mx-3 relative border-r border-gray-300">
          <logs-card
            v-for="(log, index) in filteredLogs"
            :key="index"
            :log="log"
            @click="
              log.type === 'hifz' && $canAddRecord()
                ? openHifzModal(log.additional_info.id)
                : undefined
            "
          />
        </ol>
      </template>
    </div>

    <portal to="modal">
      <hifz-details-dialog
        v-if="hifzModal"
        v-model="hifzModal"
        :id="activeHifzId"
      />
    </portal>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import { createHelpers } from "vuex-map-fields";
import { SwipeOut } from "vue-swipe-actions";
import "vue-swipe-actions/dist/vue-swipe-actions.css";

// two way binding for vuex data
const { mapFields: mapLog } = createHelpers({
  getterType: "log/getField",
  mutationType: "log/updateField",
});

export default {
  components: { SwipeOut },

  data: () => ({
    loading: false,
    activeHifzId: null,

    hifzModal: false,

    activeTab: "hifz",
  }),

  async fetch() {
    this.loading = true;
    // get user id from route params
    const userId = this.$route.params.id;

    await this.$store.dispatch("log/get", userId);

    if (!this.repeats.length) await this.$store.dispatch("repeat/list");

    this.loading = false;
  },

  computed: {
    ...mapGetters("log", [
      "hifzLogs",
      "repeatsLogs",
      "currentSurahPages",
      "progress",
      "lastNewPageDate",
    ]),

    ...mapGetters("repeat", [
      "repeats",
      "hasSeventh",
      "isRestricted",
      "redRestrictionPercentage",
    ]),

    ...mapLog(["current"]),

    user() {
      return this.$store.state.user || {};
    },

    seventhIssue() {
      return this.hasSeventh && this.user.seventh_rule_flag !== false;
    },

    redIssue() {
      return !this.seventhIssue && this.isRestricted;
    },

    filteredLogs() {
      return this.activeTab === "hifz" ? this.hifzLogs : this.repeatsLogs;
    },

    progressColor() {
      if (this.progress > 100 || this.lastNewPageDate > 30) return "bg-error";
      else if (this.lastNewPageDate > 14) return "bg-warning";
      else return "bg-success";
    },
  },

  methods: {
    openHifzModal(hifzId) {
      this.hifzModal = true;

      this.activeHifzId = hifzId;
    },
  },
};
</script>

<style></style>
