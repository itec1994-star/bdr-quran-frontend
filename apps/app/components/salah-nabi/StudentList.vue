<template>
  <dots-loader v-if="loading" />

  <div v-else>
    <div class="flex items-center mb-8">
      <div class="flex flex-col flex-grow">
        <div class="text-lg font-bold">اوائل الصلاة عالنبي</div>
        <div class="text-slate-500">
          من <strong>{{ expectedSalahNabi | number("0,0") }}</strong> مطلوب
          لليوم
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
                :to="`/profile/${student.id}/zikr`"
                class="font-bold font-lg text-slate-700 mb-2"
              >
                {{ student.name }}
              </nuxt-link>
            </div>

            <div class="text-xl font-black" :class="salahColorClass(student)">
              {{
                (Number(student.normal_sum) + Number(student.formed_sum))
                  | number("0,0")
              }}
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

const { mapFields: mapsSalahNabi } = createHelpers({
  getterType: "salah-nabi/getField",
  mutationType: "salah-nabi/updateField",
});
export default {
  data: () => ({
    loading: false,
  }),

  async fetch() {
    this.loading = true;

    const groupId = this.$route.params.id;

    await this.$store.dispatch("salah-nabi/students", groupId);

    this.loading = false;
  },

  computed: {
    ...mapsSalahNabi(["students"]),

    expectedSalahNabi() {
      return this.$dayjs().diff("2024-09-03", "day") * 2500;
    },

    sortedStudents() {
      // sort students by student.formed_sum + student.normal_sum
      return orderBy(
        this.students,
        (student) => Number(student.formed_sum) + Number(student.normal_sum),
        ["desc"]
      );
    },
  },

  methods: {
    salahColorClass(student) {
      const total = Number(student.formed_sum) + Number(student.normal_sum);
      return total >= this.expectedSalahNabi
        ? "text-success"
        : total >= this.expectedSalahNabi * 0.8
        ? "text-warning"
        : "text-error";
    },
  },
};
</script>

<style></style>
