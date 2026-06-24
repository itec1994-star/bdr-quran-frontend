<template>
  <dots-loader v-if="loading" />

  <div v-else>
    <div class="flex items-center">
      <tailwind-search-input class="flex-grow" v-model="search" />
      <button
        @click="showSort = true"
        class="mr-3 p-3 mb-8 bg-purple-100 rounded-lg"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-6 w-6 text-accent"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
          />
        </svg>
      </button>
    </div>

    <div class="grid md:grid-cols-2 gap-5">
      <nuxt-link
        v-for="student in filteredStudents"
        :to="`/profile/${student.id}/repeats`"
        class="rounded-xl border border-transparent"
        :key="student.id"
        style="background: linear-gradient(45deg, #3699ff, #1bc5bd)"
      >
        <div class="py-3 px-4 bg-white rounded-xl" style="margin: 1px">
          <div class="flex items-center">
            <img
              class="rounded h-12 w-12 object-cover"
              :src="`https://api.evally.net/${student.image}`"
              alt=""
            />

            <div class="flex-grow mx-4">
              <div class="font-bold font-lg text-slate-700 mb-2">
                {{ student.name }}
              </div>
              <div class="flex items-center">
                <div class="bg-success rounded-sm w-3 h-5 ml-1"></div>
                <div class="text-success font-extrabold text-xl">
                  {{ student.repeat_cards.success }}
                </div>

                <div class="bg-warning rounded-sm w-3 h-5 ml-1 mr-4"></div>
                <div class="text-warning font-extrabold text-xl">
                  {{ student.repeat_cards.warning }}
                </div>

                <div class="bg-error rounded-sm w-3 h-5 ml-1 mr-4"></div>
                <div class="text-error font-extrabold text-xl">
                  {{ student.repeat_cards.error }}
                </div>

                <template v-if="student.repeat_cards.black">
                  <div class="bg-gray-800 rounded-sm w-3 h-5 ml-1 mr-4"></div>
                  <div class="text-gray-800 font-extrabold text-xl">
                    {{ student.repeat_cards.black }}
                  </div>
                </template>

                <template v-if="student.repeat_cards.gray">
                  <div class="bg-gray-400 rounded-sm w-3 h-5 ml-1 mr-4"></div>
                  <div class="text-gray-400 font-extrabold text-xl">
                    {{ student.repeat_cards.gray }}
                  </div>
                </template>
              </div>
            </div>
          </div>
        </div>
      </nuxt-link>
    </div>

    <transition name="slide">
      <div
        class="min-h-[50vh] max-h-[50vh] bottom-0 left-0 right-0 fixed top-auto fullscreen-modal"
        v-if="showSort"
      >
        <div class="container h-[32rem] pt-4">
          <div class="flex justify-between text-slate-500 mb-8">
            <div class="text-2xl font-bold">تخصيص القائمة</div>

            <button @click="showSort = false">
              <svg-icon icon="close"></svg-icon>
            </button>
          </div>

          <div class="text-slate-500">ترتيب بحسب</div>

          <tailwind-select
            v-model="sort"
            placeholder="اختر الترتيب"
            clearable
            label="text"
            :options="sortItems"
            class="mb-4"
          ></tailwind-select>

          <div class="flex items-center">
            <tailwind-switch v-model="sortDesc" class="mb-8">
              ترتيب تنازلي
            </tailwind-switch>
          </div>

          <div class="text-slate-500">تصفية (قريباً)</div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
import { get } from "lodash";

export default {
  data: () => ({
    loading: false,

    search: "",
    showSort: false,

    sort: { text: "افتراضي", value: "sort_num" },
    sortDesc: false,

    sortItems: [
      { text: "افتراضي", value: "sort_num" },
      { text: "الأخضر", value: "repeat_cards.success" },
      { text: "الأصفر", value: "repeat_cards.warning" },
      { text: "الأحمر", value: "repeat_cards.error" },
    ],

    students: [],
  }),

  async fetch() {
    this.loading = true;

    const groupId = this.$route.params.id;

    this.students = await this.$store.dispatch(
      "student/studentsWithRepeats",
      groupId
    );

    this.loading = false;
  },

  computed: {
    filteredStudents() {
      return (this.students || [])
        .filter((student) => student.name.includes(this.search))
        .sort((a, b) => {
          const first = this.sortDesc ? b : a;
          const second = this.sortDesc ? a : b;

          return get(first, this.sort.value) - get(second, this.sort.value);
        });

      //
    },
  },
};
</script>

<style></style>
