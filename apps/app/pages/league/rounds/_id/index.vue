<template>
  <div
    dir="rtl"
    class="h-screen font-alexandria overflow-auto bg-slate-200 py-8"
  >
    <div class="text-3xl font-bold text-center text-slate-800 mb-6">
      بدء جولة جديدة
    </div>

    <validation-observer ref="form">
      <transition name="fade">
        <div
          class="max-w-[850px] mx-auto rounded-xl bg-white shadow- px-12 py-6"
          key="1"
          v-if="activeTab === 1"
        >
          <div class="text-lg font-semibold text-slate-700 mb-6">
            في البداية .. لنقم باختيار معلومات الجولة:
          </div>

          <div class="text-slate-600 required">اسم الجولة</div>
          <validation-provider
            v-slot="{ errors }"
            name="اسم الجولة"
            rules="required"
          >
            <tailwind-input
              v-model="name"
              placeholder="ادخل اسم الجولة"
              :errors="errors"
            />
          </validation-provider>

          <div class="text-slate-600 required">حالة الجولة</div>
          <validation-provider
            v-slot="{ errors }"
            name="حالة الجولة"
            rules="required"
          >
            <tailwind-select
              v-model="status"
              :options="statuses"
              :errors="errors"
              placeholder="اختر حالة الجولة"
              class="mb-6"
            />
          </validation-provider>

          <div class="text-slate-600 required">المجموعة</div>

          <validation-provider
            v-slot="{ errors }"
            name="اسم المجموعة"
            rules="required"
          >
            <tailwind-select
              v-model="group"
              placeholder="اختر المجموعة"
              :options="filteredGroups"
              :loading="loading"
              label="slug"
              class="mb-8"
              :errors="errors"
              :reduce="(__group) => __group.name"
            />
          </validation-provider>

          <!-- grid 2 columns -->
          <div class="grid grid-cols-2 gap-x-4">
            <div class="col-span-1">
              <div class="text-slate-600">
                بداية الجولة:

                <span class="text-sm text-success">
                  ({{ $dayjs(start_date).format("dddd DD-MM") }})
                </span>
              </div>

              <tailwind-input
                type="date"
                placeholder="ادخل التاريخ"
                v-model="start_date"
              />
            </div>

            <div class="col-span-1">
              <div class="text-slate-600">
                نهاية الجولة:

                <span class="text-sm text-warning">
                  ({{ $dayjs(end_date).format("dddd DD-MM") }})
                </span>
              </div>

              <tailwind-input
                type="date"
                placeholder="ادخل التاريخ"
                v-model="end_date"
              />
            </div>
          </div>

          <div class="flex items-center gap-x-2 mt-8">
            <tailwind-delete-btn :icon="false" @click="deleteModal = true">
              حذف الجولة
            </tailwind-delete-btn>

            <div class="flex-grow" />

            <nuxt-link class="btn px-8" to="/league/rounds"> الرجوع </nuxt-link>

            <button
              class="btn btn-primary px-8"
              :class="{ 'btn-disabled': loading }"
              :disabled="loading"
              @click="ViewMatchesTable"
            >
              التالي
            </button>
          </div>
        </div>

        <div key="2" v-else class="container">
          <div class="text-lg font-semibold text-slate-700 mb-6">
            بعدها .. لنقم ببناء المواجهات:
          </div>

          <div class="grid lg:grid-cols-3 gap-x-4">
            <div class="lg:col-span-1 rounded-xl bg-white p-4">
              <tailwind-input
                v-model="studentSearch"
                dense
                placeholder="يمكنك البحث عن الطالب من هنا"
              />

              <!-- loop over students -->
              <!--  create a card with select action in the left sided using tailwindcss -->

              <div v-for="student in filteredStudents" :key="student.id">
                <div class="flex items-center">
                  <div class="flex-grow">{{ student.name }}</div>

                  <button
                    class="btn btn-sm btn-ghost text-primary btn-primary"
                    @click.prevent="selectStudent(student)"
                  >
                    اختيار
                  </button>
                </div>

                <hr class="border-dashed my-2" />
              </div>
            </div>

            <div class="lg:col-span-2 bg-white rounded-xl py-4 px-8">
              <div v-for="(match, index) in matches" :key="index">
                <div
                  class="flex items-center justify-between bg-white-transparent-4"
                >
                  <div
                    class="competitor-container competitor-one rounded-r"
                    style="flex: 1 1 0%"
                  >
                    <span class="text-slate-600 flex-grow">
                      {{ match.first_name }}
                    </span>

                    <tailwind-delete-btn
                      color="text-slate-500"
                      @click="deselectStudent('first', match.first_id)"
                    />
                  </div>

                  <div class="competitor-vs">VS</div>

                  <div
                    class="competitor-container competitor-two rounded-l"
                    style="flex: 1 1 0%"
                  >
                    <tailwind-delete-btn
                      color="text-slate-500"
                      @click="deselectStudent('second', match.second_id)"
                    />

                    <span class="flex-grow text-start text-slate-600">
                      {{ match.second_name }}
                    </span>
                  </div>
                </div>

                <div
                  class="flex items-center justify-between bg-white-transparent-4"
                >
                  <div class="grid lg:grid-cols-2 gap-4 mt-2">
                    <div class="flex items-center gap-x-2">
                      <div class="text-xs text-slate-500">الجديد</div>

                      <tailwind-input
                        v-model="match.first_hifz_goal"
                        :margin="false"
                        dense
                      />
                    </div>

                    <div class="flex items-center gap-x-2">
                      <div class="text-xs text-slate-500">التكرار</div>

                      <tailwind-input
                        v-model="match.first_repeat_goal"
                        :margin="false"
                        dense
                      />
                    </div>
                  </div>

                  <div class="px-8"></div>

                  <div class="grid lg:grid-cols-2 gap-4 mt-2">
                    <div class="flex items-center gap-x-2">
                      <div class="text-xs text-slate-500">الجديد</div>

                      <tailwind-input
                        v-model="match.second_hifz_goal"
                        :margin="false"
                        dense
                      />
                    </div>

                    <div class="flex items-center gap-x-2">
                      <div class="text-xs text-slate-500">التكرار</div>

                      <tailwind-input
                        v-model="match.second_repeat_goal"
                        :margin="false"
                        dense
                      />
                    </div>
                  </div>
                </div>

                <hr class="border-dashed border-slate-600 my-4" />
              </div>

              <div v-if="editMode" class="flex justify-center">
                <button
                  class="btn btn-primary btn-outline btn-ghost btn-sm"
                  @click="addMatch"
                >
                  إضافة مواجهة
                </button>
              </div>
            </div>
          </div>

          <div class="flex gap-x-2 mt-8">
            <button
              class="rounded-lg bg-slate-200 text-slate-500 px-8 py-2"
              @click="activeTab = 1"
            >
              الرجوع
            </button>

            <div class="flex-grow"></div>

            <button
              class="btn btn-primary text-white px-8 py-2"
              :class="{ 'btn-disabled': loading }"
              :disabled="loading"
              @click="onSubmit"
            >
              حفظ التغييرات
            </button>
          </div>
        </div>
      </transition>
    </validation-observer>

    <tailwind-delete-modal
      v-model="deleteModal"
      :loading="deleteLoading"
      @delete="deleteRound"
    >
      انت على وشك حذف الجولة. <br />
      <div class="mt-1">هذه العملية غير قابلة للاسترجاع</div>
    </tailwind-delete-modal>
  </div>
</template>

<script>
import { createHelpers } from "vuex-map-fields";
import { mapMultiRowFields } from "vuex-map-fields";
import { ValidationObserver, ValidationProvider } from "vee-validate";

// two way binding for vuex data
const { mapFields: mapRound } = createHelpers({
  getterType: "round/getField",
  mutationType: "round/updateField",
});
export default {
  layout: "empty",

  components: { ValidationObserver, ValidationProvider },

  data: () => ({
    loading: false,
    activeTab: 1,

    studentSearch: "",
    editMode: false,

    deleteModal: false,
    deleteLoading: false,

    statuses: ["scheduled", "active", "ended"],
  }),

  async fetch() {
    const id = this.$route.params.id;
    this.editMode = id !== "create";

    if (this.editMode) {
      await this.$store.dispatch("round/get", id);
    } else {
      this.$store.commit("round/RESET_DATES");
    }
  },

  computed: {
    ...mapRound([
      "round.name",
      "round.group",
      "round.status",
      "round.start_date",
      "round.end_date",
    ]),

    ...mapMultiRowFields("round", ["round.matches"]),

    filteredGroups() {
      return this.$store.getters["group/filteredGroups"];
    },

    students() {
      return this.$store.state.student.studentsLookup;
    },

    filteredStudents() {
      return this.students.filter(
        (student) =>
          // check if student is not included in matches
          // and not included in search key
          !this.matches.some(
            (match) =>
              match.first_id === student.id || match.second_id === student.id
          ) && student.name.includes(this.studentSearch)
      );
    },
  },

  watch: {
    group: {
      handler() {
        this.fetchStudents(this.group);
      },

      immediate: true,
    },
  },

  methods: {
    async fetchStudents(groupName) {
      this.loading = true;

      // reset student searching
      this.studentSearch = "";

      await this.$store.dispatch("student/lookup", groupName);

      this.loading = false;
    },

    async onSubmit() {
      this.loading = true;

      try {
        if (this.editMode) await this.$store.dispatch("round/update");
        else await this.$store.dispatch("round/create");

        this.$router.push("/league/rounds");
      } catch {}

      this.loading = false;
    },

    async deleteRound() {
      this.deleteLoading = true;

      try {
        await this.$store.dispatch("round/delete");

        this.$router.push("/league/rounds");
      } catch (error) {}
      this.deleteLoading = false;
      this.deleteModal = false;
    },

    async ViewMatchesTable() {
      if (!(await this.$refs.form.validate())) return;

      this.activeTab = 2;

      if (this.editMode) return;

      // check number of students and create matches based on the student counts / 2
      const studentsCount = this.students.length;

      this.$store.commit("round/SET_MATCHES_TABLE", studentsCount);
    },

    addMatch() {
      this.$store.commit("round/ADD_MATCH_TABLE");
    },

    selectStudent(student) {
      // reset search key
      this.studentSearch = "";

      this.$store.commit("round/SELECT_STUDENT", student);
    },

    deselectStudent(positionIndicator, studentID) {
      this.$store.commit("round/DESELECT_STUDENT", {
        positionIndicator,
        studentID,
      });
    },
  },
};
</script>

<style lang="scss">
.competitor-container {
  @apply flex relative bg-slate-300 items-center justify-between p-2 px-4 h-[50px];
  flex: 1 1 0%;

  &::after {
    content: "";
    position: absolute;
    border-radius: 4px;
    content: "";
    border-top: 27px solid transparent;
    border-bottom: 27px solid transparent;
  }

  &.competitor-one:after {
    right: 100%;
    border-right: 15px solid #cbd5e1;
  }

  &.competitor-two:after {
    left: 100%;
    border-left: 15px solid #cbd5e1;
  }
}

.competitor-vs {
  @apply flex items-center text-center font-extrabold h-[50px] bg-slate-200 text-slate-600 px-8;
}
</style>
