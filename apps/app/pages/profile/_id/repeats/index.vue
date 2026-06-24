<template>
  <div class="bg-slate-200 py-6">
    <div class="text-3xl font-bold text-center text-slate-800 mb-4">
      تكرارات {{ user.name }}
    </div>

    <div class="container">
      <!-- loop over repeats and create repeat-card component -->
      <div class="filter-switch">
        <button
          class="filter-switch-btn"
          :class="sortBy === 'surah_index' && 'active'"
          @click="sortBy = 'surah_index'"
        >
          ترتيب السورة
        </button>

        <button
          class="filter-switch-btn"
          :class="sortBy === 'repeats' && 'active'"
          @click="sortBy = 'repeats'"
        >
          عدد التكرار
        </button>

        <button
          class="filter-switch-btn"
          :class="sortBy === 'last_repeat' && 'active'"
          @click="sortBy = 'last_repeat'"
        >
          التاريخ
        </button>
      </div>

      <portal to="modal">
        <repeat-dialog
          v-if="repeatDialog"
          v-model="repeatDialog"
          :student-id="parseInt($route.params.id)"
        ></repeat-dialog>
      </portal>

      <tailwind-success-alert v-if="redRepeatPercentage <= 20">
        <strong>ثابر! </strong>

        <div class="mx-1">نسبة التكرارات باللون الأحمر هي</div>

        <strong>{{ redRepeatPercentage }}%</strong>
      </tailwind-success-alert>

      <tailwind-warning-alert v-else-if="redRepeatPercentage < 50">
        <strong>انتبه! </strong>

        <div class="mx-1">نسبة التكرارات باللون الأحمر هي</div>

        <strong>{{ redRepeatPercentage }}%</strong>
      </tailwind-warning-alert>

      <tailwind-error-alert v-else>
        <strong>احذر! </strong>

        <div class="mx-1">نسبة التكرارات باللون الأحمر هي</div>

        <strong>{{ redRepeatPercentage }}%</strong>
      </tailwind-error-alert>

      <template v-if="!loading && draft.length">
        <div class="text-xl font-medium text-slate-800 mb-1">
          سور تحتاج تأكيد
        </div>

        <repeat-card
          v-for="repeat in draft"
          :key="repeat.id"
          :repeat="repeat"
        ></repeat-card>
      </template>

      <div class="flex items-center mb-2">
        <div class="flex-grow text-xl font-medium text-slate-800 mb-1">
          التكرار

          <small class="block text-slate-500">
            <template v-if="$canAddRecord()">
              اسحب نحو اليسار لإضافة تكرار
            </template>

            <template v-else>
              إذا أردت إضافة تكرار .. قم بإخبار الاستاذ المشرف
            </template>
          </small>
        </div>

        <tailwind-error-alert v-if="seventhIssue">
          لا يمكن إضافة أي تكرار أو إنتاج جديد حتى إنهاء ركن الـ 7 للسور
        </tailwind-error-alert>

        <tailwind-error-alert v-else-if="redIssue">
          لا يمكن إضافة تكرار للسور الصفراء والخضراء حتى إنهاء السور الحمراء : {{ redRestrictionPercentage }}%
        </tailwind-error-alert>

        <tailwind-create-btn
          v-if="$canAddRecord() && !seventhIssue && !redIssue"
          @click="openRepeatsDialog()"
          class="whitespace-nowrap mr-2"
        >
          إضافة سورة
        </tailwind-create-btn>
      </div>

      <tailwind-warning-alert v-if="hasBlackRepeats">
        لديك سور سوداء! لا يمكنك اضافة أي تكرار لحين تكرار هذه السور
      </tailwind-warning-alert>

      <transition name="fade">
        <misc-cards-placeholder v-if="loading"></misc-cards-placeholder>

        <div v-else>
          <swipe-out v-for="repeat in repeats" :key="repeat.id">
            <template v-slot="{ close }">
              <repeat-card :repeat="repeat" @click="close"></repeat-card>
            </template>

            <template v-if="canRepeatSurah(repeat)" #right>
              <tailwind-plus-btn
                @click="openRepeatsDialog(repeat)"
              ></tailwind-plus-btn>
            </template>
          </swipe-out>
        </div>
      </transition>

      <!-- dashed divider -->
      <div class="border-dashed border-gray-300 border-b-2 my-6"></div>

      <div class="text-xl font-medium text-slate-800 mb-1">المخزون</div>
      <transition name="fade">
        <misc-cards-placeholder v-if="loading"></misc-cards-placeholder>

        <div v-else>
          <swipe-out v-for="repeat in makhzon" :key="repeat.id">
            <template v-slot="{ close }">
              <repeat-card :repeat="repeat" @click="close"></repeat-card>
            </template>

            <template v-if="canRepeatSurah(repeat)" #right>
              <tailwind-plus-btn
                @click="openRepeatsDialog(repeat)"
              ></tailwind-plus-btn>
            </template>
          </swipe-out>
        </div>
      </transition>
    </div>
  </div>
</template>

<script>
import { ValidationObserver, ValidationProvider } from "vee-validate";
import { mapGetters } from "vuex";
import { createHelpers } from "vuex-map-fields";

import { SwipeOut } from "vue-swipe-actions";
import "vue-swipe-actions/dist/vue-swipe-actions.css";

// two way binding for vuex data
const { mapFields: mapRepeat } = createHelpers({
  getterType: "repeat/getField",
  mutationType: "repeat/updateField",
});

export default {
  components: { SwipeOut, ValidationObserver, ValidationProvider },

  data: () => ({
    userId: null,
    activeRepeat: {},

    loading: false,
    activeRepeatLoading: false,
    repeatDialog: false,
  }),

  // fetch
  async fetch() {
    this.loading = true;
    // get user id from route params
    this.userId = this.$route.params.id;

    await this.$store.dispatch("repeat/list");

    this.loading = false;
  },

  validate({ params }) {
    return !!params.id;
  },

  computed: {
    user() {
      return this.$store.state.user || {};
    },

    ...mapRepeat(["allRepeats", "sortBy", "repeat"]),

    ...mapGetters("repeat", [
      "draft",
      "nonDraft",
      "sortedRepeats",
      "repeats",
      "makhzon",
      "hasBlackRepeats",
      "hasSeventh",
      "hasRedRepeats",
      "redRepeatsCount",
      "activeCardCount",
      "redRepeatPercentage",
      "redRestrictionPercentage",
      "isRestricted",
    ]),

    seventhIssue() {
      return this.hasSeventh && this.user.seventh_rule_flag !== false;
    },

    redIssue() {
      return !this.seventhIssue && this.isRestricted;
    },
  },

  methods: {
    openRepeatsDialog(repeat) {
      if (!repeat) {
        this.$store.commit("repeat/RESET_REPEAT");
      } else {
        const _repeat = {
          ...repeat,
          last_repeat: new Date().toISOString().substring(0, 10),
          repeats: 1,
        };

        this.$store.commit("repeat/SET_REPEAT", _repeat);
      }

      this.repeatDialog = true;
    },

    canRepeatSurah(repeat) {
      if (!this.$canAddRecord()) return false;

      if (repeat && (repeat.color === "gray" || repeat.status === "FROZEN")) {
        return true;
      }

      if (this.seventhIssue) {
        const startDate = new Date("2023-06-01");
        const date = new Date(repeat.last_repeat);
        return repeat.repeats < 7 && date >= startDate;
      }
      if (this.hasBlackRepeats) {
        return repeat.color === "black" || repeat.repeats < 7;
      }
      if (this.redIssue) {
        return repeat.color === "error";
      }
      return true;
    },
  },
};
</script>
