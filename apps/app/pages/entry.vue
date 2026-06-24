<template>
  <div class="container py-2 md:py-8">
    <div class="flex items-center justify-between mb-2 md:mb-6">
      <h1 class="text-lg md:text-3xl font-bold text-slate-800">إدخال مركزي</h1>
    </div>

    <div class="bg-white rounded-xl shadow-md p-3 md:p-6 mb-3 md:mb-6">
      <div class="grid md:grid-cols-3 gap-3 md:gap-6">
        <!-- Group Selection -->
        <div>
          <label class="block text-slate-500 mb-1 md:mb-2 text-sm md:text-base">المجموعة</label>
          <tailwind-select
            v-model="selectedGroup"
            :options="groupOptions"
            placeholder="اختر المجموعة"
            label="slug"
            :reduce="(group) => group.name"
            @input="onGroupChange"
          />
        </div>

        <!-- Student Selection -->
        <div>
          <label class="block text-slate-500 mb-1 md:mb-2 text-sm md:text-base">الطالب</label>
          <tailwind-select
            v-model="selectedStudent"
            :options="studentOptions"
            placeholder="اختر الطالب"
            label="name"
            :disabled="!selectedGroup"
            @input="onStudentChange"
          />
        </div>

        <!-- Type Selection -->
        <div>
          <label class="block text-slate-500 mb-1 md:mb-2 text-sm md:text-base">النوع</label>
          <div class="flex gap-4">
            <button
              class="flex-1 py-2 rounded-lg border-2 font-bold transition-colors text-sm md:text-base"
              :class="
                selectedType === 'repeat'
                  ? 'bg-primary text-white border-primary'
                  : 'border-slate-200 text-slate-500'
              "
              @click="selectedType = 'repeat'"
            >
              تكرار
            </button>
            <button
              class="flex-1 py-2 rounded-lg border-2 font-bold transition-colors text-sm md:text-base"
              :class="
                selectedType === 'hifz'
                  ? 'bg-primary text-white border-primary'
                  : 'border-slate-200 text-slate-500'
              "
              @click="selectedType = 'hifz'"
            >
              حفظ
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Content Area -->
    <transition name="fade" mode="out-in">
      <div v-if="selectedStudent && selectedType === 'repeat'" key="repeat">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-base md:text-xl font-bold text-slate-800">
            تكرارات {{ selectedStudent.name }}
          </h2>

          <tailwind-error-alert v-if="seventhIssue">
            لا يمكن إضافة أي تكرار أو إنتاج جديد حتى إنهاء ركن الـ 7 للسور
          </tailwind-error-alert>

          <tailwind-error-alert v-else-if="redIssue">
            لا يمكن إضافة تكرار للسور الصفراء والخضراء حتى إنهاء السور الحمراء (النسبة: {{ redRestrictionPercentage }}% - الحد المسموح 25%)
          </tailwind-error-alert>

          <tailwind-create-btn
            v-if="$canAddRecord() && !seventhIssue && !redIssue"
            @click="openRepeatDialog"
          >
            إضافة تكرار
          </tailwind-create-btn>
        </div>

        <tailwind-warning-alert v-if="hasBlackRepeats">
          لديك سور سوداء! لا يمكنك اضافة أي تكرار لحين تكرار هذه السور
        </tailwind-warning-alert>

        <div v-if="loading" class="py-8 flex justify-center">
          <dots-loader />
        </div>

        <div v-else class="space-y-4">
          <div
            v-if="repeatsList.length === 0 && makhzonList.length === 0"
            class="text-center text-slate-500 py-8"
          >
            لا يوجد تكرارات لهذا الطالب
          </div>

          <swipe-out v-for="repeat in repeatsList" :key="repeat.id">
            <template v-slot="{ close }">
              <repeat-card :repeat="repeat" :student-id="selectedStudent.id" @click="close"></repeat-card>
            </template>
            <template v-if="canRepeatSurah(repeat)" #right>
              <tailwind-plus-btn
                @click="openRepeatDialog(repeat)"
              ></tailwind-plus-btn>
            </template>
          </swipe-out>

          <div v-if="makhzonList.length > 0" class="mt-8">
            <h3 class="text-lg font-bold text-slate-700 mb-4">المخزون</h3>
            <swipe-out v-for="repeat in makhzonList" :key="repeat.id">
              <template v-slot="{ close }">
                <repeat-card :repeat="repeat" :student-id="selectedStudent.id" @click="close"></repeat-card>
              </template>
              <template v-if="canRepeatSurah(repeat)" #right>
                <tailwind-plus-btn
                  @click="openRepeatDialog(repeat)"
                ></tailwind-plus-btn>
              </template>
            </swipe-out>
          </div>
        </div>

        <repeat-dialog
          v-if="repeatDialog"
          v-model="repeatDialog"
          :student-id="selectedStudent.id"
        />
      </div>

      <div v-else-if="selectedStudent && selectedType === 'hifz'" key="hifz">
        <div class="flex items-center justify-between mb-4">
           <h2 class="text-base md:text-xl font-bold text-slate-800">
            إنتاج الحفظ {{ selectedStudent.name }}
          </h2>
          <tailwind-create-btn v-if="$canAddRecord() && !seventhIssue && !redIssue" @click="openHifzDialog">
            إضافة حفظ
          </tailwind-create-btn>
        </div>

        <tailwind-error-alert v-if="seventhIssue">
          لا يمكن إضافة أي سورة حتى انهاء ركن الـ 7 لجميع السور. يرجى التحقق من
          صفحة التكرار
        </tailwind-error-alert>

        <tailwind-error-alert v-else-if="redIssue">
          لا يمكن إضافة إنتاج جديد حتى معالجة السور الحمراء (النسبة: {{ redRestrictionPercentage }}% - الحد المسموح 25%)
        </tailwind-error-alert>

        <!-- Hifz Logs Display -->
         <div v-if="loading" class="py-8 flex justify-center">
          <dots-loader />
        </div>
        <div v-else>
          <div
            v-if="hifzLogs.length === 0"
            class="text-center text-slate-500 py-8"
          >
            لا يوجد سجلات حفظ لهذا الطالب
          </div>
          <ol v-else class="mx-3 relative border-r border-gray-300">
            <logs-card
              v-for="(log, index) in hifzLogs"
              :key="index"
              :log="log"
              @click="openHifzDialog(log.additional_info)"
            />
          </ol>
        </div>

        <hifz-details-dialog
          v-if="hifzDialog"
          v-model="hifzDialog"
          :student-id="selectedStudent.id"
          :id="selectedHifzId"
        />
      </div>
      
      <div v-else class="text-center text-slate-400 py-12">
        يرجى اختيار الطالب ونوع السجل
      </div>
    </transition>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import { createHelpers } from "vuex-map-fields";
import { SwipeOut } from "vue-swipe-actions";
import "vue-swipe-actions/dist/vue-swipe-actions.css";

import RepeatDialog from "~/components/Repeat/Dialog.vue";
import RepeatCard from "~/components/Repeat/Card.vue";
import HifzDetailsDialog from "~/components/hifz/DetailsDialog.vue";
import LogsCard from "~/components/Logs/Card.vue";
import DotsLoader from "~/components/DotsLoader.vue";

// map repeat fields
const { mapFields: mapRepeat } = createHelpers({
  getterType: "repeat/getField",
  mutationType: "repeat/updateField",
});

// map log fields
const { mapFields: mapLog } = createHelpers({
  getterType: "log/getField",
  mutationType: "log/updateField",
});

export default {
  components: { 
    SwipeOut,
    RepeatDialog,
    RepeatCard,
    HifzDetailsDialog,
    LogsCard,
    DotsLoader
  },
  
  data: () => ({
    selectedGroup: null,
    selectedStudent: null,
    selectedStudentDetails: null,
    selectedType: "repeat",
    loading: false,
    repeatDialog: false,
    hifzDialog: false,
    selectedHifzId: null,
  }),

  computed: {
    ...mapGetters({
      filteredGroups: "group/filteredGroups",
      studentsLookup: "student/getField",
      hifzLogs: "log/hifzLogs",
      currentSurahPages: "log/currentSurahPages",
      progress: "log/progress",
      lastNewPageDate: "log/lastNewPageDate",
      // Repeat getters
      hasSeventh: "repeat/hasSeventh",
      hasBlackRepeats: "repeat/hasBlackRepeats",
      hasRedRepeats: "repeat/hasRedRepeats",
      redRepeatsCount: "repeat/redRepeatsCount",
      activeCardCount: "repeat/activeCardCount",
      redRepeatPercentage: "repeat/redRepeatPercentage",
      redRestrictionPercentage: "repeat/redRestrictionPercentage",
      isRestricted: "repeat/isRestricted",
    }),

    ...mapLog(["current"]),
    
    // Manual map since mapGetters might differ based on store implementation
    groupOptions() {
      return this.$store.getters["group/filteredGroups"];
    },
    
    studentOptions() {
      return this.$store.state.student.studentsLookup;
    },

    repeatsList() {
      return this.$store.getters["repeat/repeats"];
    },

    makhzonList() {
      return this.$store.getters["repeat/makhzon"];
    },

    user() {
      return this.$store.state.user || {};
    },

    seventhIssue() {
      return this.hasSeventh && this.selectedStudentDetails?.seventh_rule_flag !== false;
    },

    redIssue() {
      return !this.seventhIssue && this.isRestricted;
    },

    // Repeat mapping
    ...mapRepeat([
      "repeat.id",
      "repeat.name",
      "repeat.last_repeat",
      "repeat.mark",
      "repeat.repeats",
      "repeat.method",
      "repeat.notes",
      "repeat.status",
    ]),
    
    progressColor() {
      if (this.progress > 100 || this.lastNewPageDate > 30) return "bg-error";
      else if (this.lastNewPageDate > 14) return "bg-warning";
      else return "bg-success";
    },
  },

  async fetch() {
    if (!this.$store.getters['hasPermission']('access_centralized_entry')) {
      this.$router.push('/');
      return;
    }

    await this.$store.dispatch("group/list");
  },

  methods: {
    async onGroupChange(group) {
      this.selectedStudent = null;
      // If group is passed (from @input event), use it. Otherwise use this.selectedGroup (fallback)
      const groupName = group || this.selectedGroup;
      
      if (groupName) {
        await this.$store.dispatch("student/lookup", groupName);
      }
    },

    async onStudentChange() {
      if (this.selectedStudent) {
        try {
           this.selectedStudentDetails = await this.$axios.$get(`/students/${this.selectedStudent.id}`);
        } catch (e) { console.error(e); }

        this.fetchRecords();
      }
    },

    async fetchRecords() {
      if (!this.selectedStudent) return;
      
      this.loading = true;
      if (this.selectedType === 'repeat') {
        await this.$store.dispatch("repeat/list", this.selectedStudent.id);
      } else {
        // Fetch Hifz records. 
        // store/hifz/index.js doesn't have a 'list' action that takes studentId?
        // It has 'get' for a single record.
        // Maybe store/log/list?
        await this.$store.dispatch("log/get", this.selectedStudent.id);
      }
      this.loading = false;
    },
    
    openRepeatDialog(repeat = null) {
      this.$store.commit("repeat/RESET_REPEAT");
      if (repeat && repeat.id) {
        // Only set the name and id, so date/repeats/etc use the defaults (Today, 1)
        this.$store.commit("repeat/SET_REPEAT", {
          id: repeat.id,
          name: repeat.name
        });
      }
      this.repeatDialog = true;
    },

    openHifzDialog(hifz = null) {
        this.selectedHifzId = hifz ? hifz.id : null;
        this.hifzDialog = true;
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

  watch: {
    selectedType() {
      this.fetchRecords();
    }
  }
};
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter, .fade-leave-to {
  opacity: 0;
}
</style>