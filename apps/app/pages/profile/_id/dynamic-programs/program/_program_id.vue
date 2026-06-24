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
    <div class="bg-white rounded-xl shadow-lg p-8 mb-6">
      <div class="text-xl text-slate-800 font-bold mb-2">{{ program.name }}</div>
      <div class="text-slate-500 mb-4">اختر ما قمت به اليوم ثم اضغط حفظ</div>
      <div v-if="hasExistingToday" class="bg-blue-50 border border-blue-200 text-blue-700 text-sm rounded-lg p-3 mb-4">
        لقد أرسلت سجل اليوم مسبقاً. يمكنك تعديله الآن وسيتم تحديث السجل.
      </div>
      <div class="mb-4">
        <div class="text-slate-500">التاريخ</div>
        <tailwind-input
          type="date"
          v-model="submissionDate"
          :min="yesterday"
          :max="today"
        />
      </div>
      <div v-for="(field, fi) in program.fields" :key="fi" class="mb-4">
        <div class="text-slate-800 font-bold mb-2">{{ field.name }}</div>
        <template v-if="field.type === 'multi'">
          <div
            v-for="(choice, ci) in field.choices"
            :key="ci"
            class="flex items-center justify-between p-3 mb-2 rounded-lg cursor-pointer border-2 transition-all"
            :class="isMultiSelected(fi, ci) ? 'border-primary bg-primary/10' : 'border-gray-200 bg-white'"
            @click="toggleMultiSelection(fi, ci)"
          >
            <div class="font-bold text-slate-700">{{ choice.label }}</div>
            <div class="text-sm text-slate-500">جواهر: {{ choice.gems }}</div>
          </div>
        </template>
        <tailwind-select
          v-else
          :value="submission.selections[fi]"
          :options="fieldOptions(field)"
          label="label"
          :reduce="(option) => option.value"
          :searchable="false"
          @input="select(fi, $event)"
        />
      </div>
      <button
        class="block-btn text-white font-bold shadow-lg mb-3"
        :class="saving ? 'bg-gray-400' : 'bg-primary'"
        :disabled="saving"
        @click="save"
      >
        {{ saving ? 'جاري الحفظ...' : (hasExistingToday && submissionDate === today ? 'تحديث' : 'حفظ') }}
      </button>
    </div>

    <div class="bg-white rounded-xl shadow-lg p-8 mb-6">
      <div class="text-xl text-slate-800 font-bold mb-4">ترتيب المجموعة</div>
      <div class="flex gap-2 mb-4">
        <button
          class="px-4 py-2 rounded-lg text-sm font-bold"
          :class="rankingTab === 'individual' ? 'bg-primary text-white' : 'bg-gray-100 text-slate-600'"
          @click="rankingTab = 'individual'"
        >
          ترتيب الأفراد
        </button>
        <button
          class="px-4 py-2 rounded-lg text-sm font-bold"
          :class="rankingTab === 'team' ? 'bg-primary text-white' : 'bg-gray-100 text-slate-600'"
          @click="rankingTab = 'team'"
        >
          ترتيب الفرق
        </button>
      </div>

      <div v-if="rankingTab === 'individual'">
        <div class="text-slate-500 mb-4">ترتيب الطلاب حسب اجمالي الجواهر</div>
        <div v-if="rankingLoading" class="text-slate-500">جاري التحميل...</div>
        <div v-else>
          <div v-for="item in ranking" :key="item.id" class="flex justify-between mb-2">
            <div class="font-bold text-slate-800">{{ item.name }}</div>
            <div class="text-slate-500">جواهر: {{ item.total_gems }}</div>
          </div>
        </div>
      </div>

      <div v-if="rankingTab === 'team'">
        <div class="text-slate-500 mb-4">ترتيب الفرق حسب اجمالي الجواهر</div>
        <div v-if="teamRankingLoading" class="text-slate-500">جاري التحميل...</div>
        <div v-else>
          <div v-for="(item, index) in teamRanking" :key="item.team_id || 'unassigned'" class="mb-3">
            <div
              class="flex justify-between cursor-pointer"
              @click="toggleTeam(item.team_id)"
            >
              <div class="font-bold text-slate-800">
                <span class="text-slate-400 me-2">{{ index + 1 }}</span>
                {{ item.team_name || 'بدون فريق' }}
                <span class="text-xs text-slate-400">({{ item.members_count }})</span>
              </div>
              <div class="text-slate-500">جواهر: {{ item.total_gems }}</div>
            </div>
            <div v-if="expandedTeams.includes(item.team_id)" class="mt-1 mr-6 border-r-2 border-gray-200 pr-3">
              <div v-for="member in item.members" :key="member.id" class="flex justify-between py-1 text-sm">
                <div class="text-slate-600">{{ member.name }}</div>
                <div class="text-slate-400">{{ member.total_gems }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { createHelpers } from "vuex-map-fields";
const { mapFields: mapDynamic } = createHelpers({
  getterType: "dynamic-program/getField",
  mutationType: "dynamic-program/updateField",
});
export default {
  data: () => ({ saving: false, rankingLoading: false, ranking: [], rankingTab: 'individual', teamRanking: [], teamRankingLoading: false, hasExistingToday: false, expandedTeams: [] }),
  async fetch() {
    const programId = this.$route.params.program_id;
    await this.$store.dispatch("dynamic-program/get", programId);
    const existing = await this.$store.dispatch("dynamic-program/getTodaySubmission", {
      studentId: this.$route.params.id,
      programId,
    });
    this.hasExistingToday = !!(existing && existing.id);
    await this.loadRanking()
  },
  computed: {
    ...mapDynamic(["program", "submission"]),
    user() {
      return this.$store.state.user || {};
    },
    studentId() {
      return this.$route.params.id;
    },
    submissionDate: {
      get() {
        return this.submission.date
      },
      set(value) {
        this.$store.commit("dynamic-program/updateField", {
          path: "submission.date",
          value,
        })
      },
    },
    today() {
      const d = new Date();
      return d.toISOString().slice(0, 10);
    },
    yesterday() {
      const d = new Date();
      d.setDate(d.getDate() - 1);
      return d.toISOString().slice(0, 10);
    },
  },
  watch: {
    rankingTab(val) {
      if (val === 'team' && !this.teamRanking.length) {
        this.loadTeamRanking()
      }
    }
  },
  methods: {
    fieldOptions(field) {
      const choices = Array.isArray(field.choices) ? field.choices : [];
      return choices.map((choice, index) => ({
        value: index,
        label: `${choice.label} - جواهر: ${choice.gems}`,
      }));
    },
    select(fi, ci) {
      this.$store.commit("dynamic-program/SET_SELECTION", {
        fieldIndex: fi,
        choiceIndex: ci,
      });
    },
    toggleMultiSelection(fi, ci) {
      this.$store.commit("dynamic-program/TOGGLE_MULTI_SELECTION", {
        fieldIndex: fi,
        choiceIndex: ci,
      });
    },
    isMultiSelected(fi, ci) {
      const sel = this.submission.selections[fi];
      return Array.isArray(sel) && sel.includes(ci);
    },
    async save() {
      this.saving = true
      try {
        const allowedDates = [this.today, this.yesterday]
        if (!allowedDates.includes(this.submission.date)) {
          this.$store.commit('SHOW_ERROR_MESSAGE', 'يمكن الإرسال لليوم أو الأمس فقط', { root: true })
          this.saving = false
          return
        }
        await this.$store.dispatch("dynamic-program/submit", {
          studentId: this.studentId,
          date: this.submission.date,
        });
        if (this.hasExistingToday && this.submission.date === this.today) {
          this.hasExistingToday = true
        } else {
          this.$router.push(`/profile/${this.studentId}/dynamic-programs`);
        }
      } finally {
        this.saving = false
      }
    },
    async loadRanking() {
      this.rankingLoading = true
      try {
        const res = await this.$axios.$get(
          `/dynamic-programs/${this.$route.params.program_id}/students`,
          { params: { group: this.user.group } }
        )
        this.ranking = res || []
      } finally {
        this.rankingLoading = false
      }
    },
    toggleTeam(teamId) {
      const key = teamId ?? 'unassigned'
      const idx = this.expandedTeams.indexOf(key)
      if (idx === -1) {
        this.expandedTeams.push(key)
      } else {
        this.expandedTeams.splice(idx, 1)
      }
    },
    async loadTeamRanking() {
      this.teamRankingLoading = true
      try {
        const res = await this.$axios.$get(
          `/dynamic-programs/${this.$route.params.program_id}/team-stats`,
          { params: { group: this.user.group } }
        )
        this.teamRanking = res || []
      } finally {
        this.teamRankingLoading = false
      }
    }
  },
};
</script>
<style></style>
