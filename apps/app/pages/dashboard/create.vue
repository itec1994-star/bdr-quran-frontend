<template>
  <div
    dir="rtl"
    class="h-screen font-alexandria overflow-auto bg-slate-200 py-8"
  >
    <div class="text-3xl font-bold text-center text-slate-800 mb-6">
      بدء جلسة حفظ جديدة
    </div>

    <div class="max-w-[850px] mx-auto rounded-xl bg-white shadow- px-12 py-6">
      <transition name="fade">
        <div key="1" v-if="activeTab === 1">
          <div class="text-lg font-semibold text-slate-700 mb-6">
            في البداية .. لنقم باختيار توقيت الفترة:
          </div>

          <dashboard-timer v-model="duration" />

          <div class="flex justify-end mt-8">
            <button
              class="rounded-lg bg-primary text-white px-8 py-2"
              @click="activeTab = 2"
            >
              التالي
            </button>
          </div>
        </div>

        <div key="2" v-else>
          <div class="text-lg font-semibold text-slate-700 mb-6">
            بعدها .. لنقم باختيار المجموعة:
          </div>

          <tailwind-select
            v-model="group"
            placeholder="اختر المجموعة"
            :options="filteredGroups"
            label="slug"
            class="mb-8"
            :reduce="(__group) => __group.name"
          />

          <div v-if="loading">
            <spinner-loader />
          </div>

          <div v-else-if="group">
            <div class="text-lg font-semibold text-slate-700 mb-3">
              والآن .. قم بالغاء اختيار الطلاب الغائبين او غير المشاركين
              بالجلسة:
            </div>

            <tailwind-warning-alert>
              يفيد استبعاد الطلاب الغائبين او المسافرين في تقليص عدد الافراد
              الفاعلين ضمن فترة الحفظ وعرض احصائيات ادق
            </tailwind-warning-alert>

            <tailwind-input
              v-model="studentSearch"
              dense
              placeholder="يمكنك البحث عن الطالب من هنا"
            />

            <div class="max-h-[400px] overflow-y-auto">
              <div v-for="student in filteredStudents" :key="student.id">
                <div class="flex items-center mb-2">
                  <div class="flex-grow text-lg">
                    {{ student.name }}
                  </div>

                  <tailwind-switch v-model="student.active" />
                </div>

                <hr class="border-dashed my-2" />
              </div>
            </div>
          </div>

          <div class="flex mt-8">
            <button
              class="rounded-lg bg-slate-200 text-slate-500 px-8 py-2"
              @click="activeTab = 1"
            >
              الرجوع
            </button>

            <div class="flex-grow"></div>

            <button
              class="rounded-lg bg-primary text-white px-8 py-2"
              :disabled="loading"
              @click="startSession"
            >
              بدء الجلسة
            </button>
          </div>
        </div>
      </transition>
    </div>
  </div>
</template>

<script>
import { cloneDeep } from "lodash";

export default {
  layout: "empty",

  data: () => ({
    loading: false,
    studentSearch: "",
    activeTab: 1,

    duration: 2700,
    group: undefined,
    students: [],
    start: undefined,
  }),

  fetch() {
    // get route query param
    const { group } =
      this.$route.query || this.$cookies.get("dashboard.create-options")?.group;

    this.group = group;
  },

  computed: {
    filteredGroups() {
      return this.$store.getters["group/filteredGroups"];
    },

    studentsList() {
      return this.$store.state.student.studentsLookup;
    },

    filteredStudents() {
      return this.students.filter((student) =>
        student.name.includes(this.studentSearch)
      );
    },
  },

  watch: {
    group() {
      this.fetchStudents(this.group);
    },
  },

  methods: {
    async fetchStudents(groupName) {
      this.loading = true;

      // reset student searching
      this.studentSearch = "";

      await this.$store.dispatch("student/lookup", groupName);

      const createOptions = this.$cookies.get("dashboard.create-options");

      // check if cookie is valid and can be used
      const useCookie =
        createOptions &&
        createOptions.group === groupName &&
        createOptions.students.length;

      // loop over students ids to students list
      this.students = cloneDeep(this.studentsList).map((student) => ({
        ...student,
        active: useCookie ? createOptions.students.includes(student.id) : true,
      }));

      this.loading = false;
    },

    async startSession() {
      this.loading = true;

      const studentsIDs = this.students
        .filter((student) => student.active)
        .map((student) => student.id);

      // save studentsIDs to cookies
      this.$cookies.set("dashboard.create-options", {
        group: this.group,
        students: studentsIDs,
      });

      try {
        const payload = {
          duration: this.duration / 60,
          group: this.group,
          students: studentsIDs,
        };

        const res = await this.$store.dispatch("session/create", payload);

        this.$router.push(`/dashboard/${res.id}`);
      } catch (error) {
        this.loading = false;
      }
    },
  },
};
</script>

<style></style>
