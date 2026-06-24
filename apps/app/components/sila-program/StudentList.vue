<template>
  <dots-loader v-if="loading" />

  <div v-else>
    <div class="flex items-center mb-8">
      <div class="flex flex-col flex-grow">
        <div class="text-lg font-bold">اوائل صلة</div>
        <div class="text-slate-500">
          مطلوب <strong>{{ expectedCount }}</strong> برنامج لليوم
        </div>
      </div>
    </div>

    <div class="grid md:grid-cols-2 gap-3">
      <div
        v-for="student in sortedStudents"
        class="rounded-lg border border-transparent overflow-hidden"
        :key="student.id"
        style="background: linear-gradient(45deg, #3699ff, #1bc5bd)"
      >
        <div class="pl-4 pr-1 py-1 bg-white rounded-lg" style="margin: 1px">
          <div class="flex items-center">
            <img
              class="h-12 w-12 rounded-lg object-cover"
              :src="`https://api.evally.net/${student.image}`"
              alt=""
            />

            <div class="flex-grow mx-4">
              <nuxt-link
                :to="`/profile/${student.id}/sila`"
                class="font-bold font-lg text-slate-700 mb-2"
              >
                {{ student.name }}

                <div class="font-normal text-slate-500 text-sm">
                  <strong>{{ student.sila_programs_count }}</strong> برنامج تم
                  تسليمه
                </div>
              </nuxt-link>
            </div>

            <div class="text-xl font-black" :class="colorClass(student)">
              {{ student.sila_programs_avg_points || 0 | number("0,0") }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { createHelpers } from "vuex-map-fields";
import { orderBy } from "lodash";

const { mapFields: mapSilaProgram } = createHelpers({
  getterType: "sila-program/getField",
  mutationType: "sila-program/updateField",
});
export default {
  props: {
    groupId: String,
  },

  data: () => ({
    loading: false,
  }),

  async fetch() {
    this.loading = true;

    const groupId = this.$props.groupId || this.$route.params.id;

    await this.$store.dispatch("sila-program/students", groupId);

    this.loading = false;
  },

  computed: {
    ...mapSilaProgram(["students"]),

    expectedCount() {
      return this.$dayjs().diff("2024-09-03", "day");
    },

    sortedStudents() {
      // sort students by student.formed_sum + student.normal_sum
      return orderBy(
        this.students,
        (student) => Number(student.sila_programs_avg_points || 0),
        ["desc"]
      );
    },
  },

  methods: {
    colorClass(student) {
      const average = Number(student.sila_programs_avg_points || 0);

      console.log(average);
      return average >= 80
        ? "text-success"
        : average >= 60
        ? "text-warning"
        : "text-error";
    },
  },
};
</script>

<style></style>
