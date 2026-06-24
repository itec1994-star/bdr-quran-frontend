<template>
  <div class="px-4 pb-20">
    <div class="bg-white rounded-xl shadow p-4">
      <div class="flex items-center justify-between mb-4">
        <div class="text-xl font-bold text-slate-700">نتائج برامج العبادة</div>
        <div class="text-sm text-slate-500">{{ groupName }}</div>
      </div>

      <div class="mb-4">
        <div class="text-slate-500 text-sm mb-1">اختر البرنامج</div>
        <tailwind-select
          v-model="programId"
          :options="programOptions"
          label="text"
          :reduce="(item) => item.value"
          :clearable="false"
          placeholder="اختر البرنامج"
        />
      </div>

      <div v-if="loading" class="flex justify-center py-8">
        <spinner-loader />
      </div>

      <div v-else>
        <div
          v-for="student in students"
          :key="student.id"
          class="bg-slate-50 rounded-xl border border-slate-100 px-4 py-3 flex items-center justify-between mb-2 cursor-pointer active:bg-slate-100 transition"
          @click="openDetails(student)"
        >
          <div class="flex items-center gap-x-3">
            <div
              class="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 text-sm font-bold"
            >
              {{ student.sort_num }}
            </div>
            <div>
              <div class="font-semibold text-slate-800">{{ student.name }}</div>
              <div class="text-xs text-slate-500">
                السجلات: {{ student.submissions_count }}
              </div>
            </div>
          </div>

          <div :class="['text-lg font-bold', gemsColor(student.total_gems)]">
            {{ student.total_gems }}
          </div>
        </div>

        <div v-if="students.length === 0" class="text-center py-8 text-slate-500">
          لا يوجد طلاب في هذه المجموعة
        </div>
      </div>
    </div>

    <div
      v-if="detailsOpen"
      class="fixed inset-0 z-30 bg-black bg-opacity-40 flex items-end sm:items-center justify-center"
    >
      <div class="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl max-h-[80vh] overflow-y-auto p-4">
        <div class="flex items-center justify-between mb-3">
          <div>
            <div class="text-sm text-slate-500">سجلات البرنامج</div>
            <div class="text-lg font-bold text-slate-800">
              {{ detailsStudent?.name }}
            </div>
          </div>
          <button
            class="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500"
            @click="detailsOpen = false"
          >
            ✕
          </button>
        </div>

        <div v-if="detailsLoading" class="flex justify-center py-6">
          <spinner-loader />
        </div>
        <div v-else>
          <div class="mb-3 text-sm text-slate-600">
            عدد السجلات:
            <span class="font-semibold">{{ submissions.count || 0 }}</span>
          </div>

          <div v-if="(submissions.list || []).length === 0" class="text-center py-4 text-slate-500">
            لا يوجد سجلات لهذا الطالب في هذا البرنامج
          </div>

          <div
            v-for="(row, i) in submissions.list"
            :key="i"
            class="border border-slate-100 rounded-xl px-4 py-3 mb-2"
          >
            <div class="flex items-center justify-between mb-1">
              <div class="text-sm font-semibold text-slate-800">
                {{ row.date }}
              </div>
              <div class="text-sm font-bold text-amber-600">
                {{ row.total_gems }} جواهر
              </div>
            </div>
            <div class="text-xs text-slate-600 whitespace-pre-line">
              {{ formatSelections(row.selections) }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    groupName: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      loading: false,
      programsLoading: false,
      programs: [],
      programId: null,
      students: [],
      detailsOpen: false,
      detailsLoading: false,
      detailsStudent: null,
      submissions: { count: 0, list: [] },
    };
  },
  async fetch() {
    this.programsLoading = true;
    try {
      const programs = await this.$axios.$get("/dynamic-programs", {
        params: { group: this.groupName },
      });
      this.programs = programs || [];
      if (this.programs.length && !this.programId) {
        this.programId = this.programs[0].id;
        await this.load();
      }
    } catch (e) {
      console.error(e);
    } finally {
      this.programsLoading = false;
    }
  },
  watch: {
    programId() {
      this.load();
    },
  },
  computed: {
    currentProgram() {
      return (this.programs || []).find((p) => p.id === this.programId) || null;
    },
    programFields() {
      return (this.currentProgram && this.currentProgram.fields) || [];
    },
    programOptions() {
      return (this.programs || []).map((p) => ({ value: p.id, text: p.name }));
    },
  },
  methods: {
    async load() {
      if (!this.programId) return;
      this.loading = true;
      try {
        const res = await this.$axios.$get(
          `/dynamic-programs/${this.programId}/students`,
          { params: { group: this.groupName } }
        );
        this.students = res || [];
      } catch (e) {
        console.error(e);
        this.students = [];
      } finally {
        this.loading = false;
      }
    },
    async openDetails(student) {
      if (!this.programId) return;
      this.detailsStudent = student;
      this.detailsOpen = true;
      this.detailsLoading = true;
      try {
        const res = await this.$axios.$get(
          `/dynamic-programs/${this.programId}/students/${student.id}/submissions`
        );
        this.submissions = res || { count: 0, list: [] };
      } catch (e) {
        console.error(e);
        this.submissions = { count: 0, list: [] };
      } finally {
        this.detailsLoading = false;
      }
    },
    formatSelections(sel) {
      if (!sel) return "";
      try {
        const fields = this.programFields || [];
        return Object.entries(sel)
          .map(([fi, ci]) => {
            const fIndex = Number(fi);
            const cIndex = Number(ci);
            const field = fields[fIndex] || {};
            const choices = field.choices || [];
            const choice = choices[cIndex] || {};
            const fieldName = field.name || `حقل ${fIndex + 1}`;
            const choiceLabel = choice.label || `خيار ${cIndex + 1}`;
            return `${fieldName}: ${choiceLabel}`;
          })
          .join("\n");
      } catch (e) {
        return JSON.stringify(sel, null, 2);
      }
    },
    gemsColor(total) {
      if (!total) return "text-slate-500";
      if (total >= 50) return "text-green-600";
      if (total >= 20) return "text-amber-600";
      return "text-rose-600";
    },
  },
};
</script>
