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

    <ramadan-mark-bar :mark="average" />

    <div
      v-if="previous_week_avg === average"
      class="text-warning text-lg font-medium mb-4"
    >
      نفس معدل الاسبوع السابق
    </div>

    <!-- if previous mark is better -->
    <!-- show the difference in error text -->
    <div
      v-else-if="previous_week_avg > average"
      class="text-error text-lg font-medium mb-4"
    >
      {{ previous_week_avg - average }}علامة أقل من الاسبوع السابق
    </div>

    <!-- if previous mark is worse -->
    <!-- show the difference in success text -->
    <div
      v-else-if="previous_week_avg < average"
      class="text-success text-lg font-medium mb-4"
    >
      {{ average - previous_week_avg }}علامة أعلى من الاسبوع السابق
    </div>

    <tailwind-error-alert v-if="missingPrograms > 1">
      لديك <strong class="mx-1">{{ missingPrograms }}</strong> برنامج ناقص ضمن
      الفترة
    </tailwind-error-alert>

    <div class="bg-white rounded-xl shadow-lg p-4 mb-6">
      <div class="flex items-center mb-2">
        <div class="text-base flex-grow">عرض برنامج</div>

        <tailwind-select
          v-model="dateFilter"
          placeholder="اختر التاريخ"
          :options="datesFilter"
          label="text"
          :reduce="(item) => item.value"
          :loading="loading"
          class="w-[180px]"
        >
        </tailwind-select>
      </div>

      <div class="grid grid-cols-2 gap-x-2" v-if="dateFilter === 'custom'">
        <div class="col-span-1">
          <div class="text-base flex-grow">من</div>

          <program-date-select v-model="from" placeholder="اخترالتاريخ" />
        </div>

        <div class="col-span-1">
          <div class="text-base flex-grow">إلى</div>

          <program-date-select v-model="to" placeholder="اخترالتاريخ" />
        </div>
      </div>
    </div>

    <div class="grid mb-6">
      <nuxt-link
        class="bg-primary rounded-xl shadow-lg p-3"
        :to="`/profile/${user.id}/program/create`"
      >
        <div class="text-center text-white font-medium text-xl">
          إضافة برنامج
        </div>
      </nuxt-link>
    </div>

    <div class="p-4 bg-white rounded-lg mb-6">
      <div class="grid grid-cols-2 gap-2 mb-2">
        <div class="bg-blue-50 rounded stats-card p-3">
          <div class="font-bold text-2xl">
            <span class="text-primary">{{ stats.faraed }}</span>

            <span class="text-slate-400 font-light">/35</span>
          </div>

          <div class="font-medium text-slate-600 text-sm">الفرائض</div>
        </div>

        <div class="bg-blue-50 rounded stats-card p-3">
          <div class="font-bold text-2xl">
            <span class="text-primary">{{ stats.sunan }}</span>

            <span class="text-slate-400 font-light">/126</span>
          </div>

          <div class="font-medium text-slate-600 text-sm">السنن</div>
        </div>
      </div>

      <div class="grid grid-cols-3 gap-2 mb-2">
        <div class="bg-blue-50 rounded stats-card p-3">
          <div class="font-bold text-2xl">
            <span class="text-primary">{{ stats.duha }}</span>

            <span class="text-slate-400 font-light">/7</span>
          </div>

          <div class="font-medium text-slate-600 text-sm">ضحى</div>
        </div>

        <div class="bg-blue-50 rounded stats-card p-3">
          <div class="font-bold text-2xl">
            <span class="text-primary">{{ stats.awabeen }}</span>

            <span class="text-slate-400 font-light">/7</span>
          </div>

          <div class="font-medium text-slate-600 text-sm">أوابين</div>
        </div>

        <div class="bg-blue-50 rounded stats-card p-3">
          <div class="font-bold text-2xl">
            <span class="text-primary">{{ stats.witr }}</span>

            <span class="text-slate-400 font-light">/7</span>
          </div>

          <div class="font-medium text-slate-600 text-sm">وتر</div>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-2">
        <div class="bg-blue-50 rounded stats-card p-3">
          <div class="font-bold text-2xl">
            <span class="text-primary">
              {{ stats.mokoth_count }}
            </span>

            <span class="text-slate-400 font-light">/7</span>
          </div>

          <div class="font-medium text-slate-600 text-sm">المكوث</div>
        </div>

        <div class="bg-blue-50 rounded stats-card p-3">
          <div class="font-bold text-2xl">
            <span class="text-primary">{{ stats.bakarah }}</span>
            <span class="text-slate-400 font-light">/7</span>
          </div>

          <div class="font-medium text-slate-600 text-sm">بقرة</div>
        </div>

        <div class="bg-blue-50 rounded stats-card p-3">
          <div class="font-bold text-2xl">
            <span class="text-primary">{{ stats.anaam }}</span>
            <span class="text-slate-400 font-light">/7</span>
          </div>

          <div class="font-medium text-slate-600 text-sm">انعام ويس</div>
        </div>

        <div class="bg-blue-50 rounded stats-card p-3">
          <div class="font-bold text-2xl">
            <span class="text-primary">{{ stats.siam }}</span>
            <span class="text-slate-400 font-light">/7</span>
          </div>

          <div class="font-medium text-slate-600 text-sm">صيام</div>
        </div>

        <div class="col-span-2 bg-blue-50 rounded stats-card p-3">
          <div class="font-bold text-lg">
            <misc-time-to-text
              :no-color="!!stats.tahajud"
              :time="stats.tahajud"
            />

            <template v-if="stats.tahajud_count">
              <span class="mx-1">|</span>

              {{ stats.tahajud_count }} يوم
            </template>
          </div>

          <div class="font-medium text-slate-600 text-sm">التهجد</div>
        </div>

        <div class="col-span-2 bg-blue-50 rounded stats-card p-3">
          <div class="font-bold text-lg">
            <misc-time-to-text :no-color="!!stats.qiam" :time="stats.qiam" />

            <template v-if="stats.qiam_count">
              <span class="mx-1">|</span>

              {{ stats.qiam_count }} يوم
            </template>
          </div>

          <div class="font-medium text-slate-600 text-sm">القيام</div>
        </div>

        <div class="col-span-2 bg-blue-50 rounded stats-card p-3">
          <div class="font-bold text-lg">
            <misc-time-to-text :no-color="!!stats.hifz" :time="stats.hifz" />

            <template v-if="stats.hifz_count">
              <span class="mx-1">|</span>

              {{ stats.hifz_count }} يوم
            </template>
          </div>

          <div class="font-medium text-slate-600 text-sm">الحفظ</div>
        </div>

        <div class="col-span-2 bg-blue-50 rounded stats-card p-3">
          <div class="font-bold text-lg">
            <misc-time-to-text :no-color="!!stats.awrad" :time="stats.awrad" />

            <template v-if="stats.awrad_count">
              <span class="mx-1">|</span>

              {{ stats.awrad_count }} يوم
            </template>
          </div>

          <div class="font-medium text-slate-600 text-sm">جلسة الذكر</div>
        </div>

        <div class="col-span-2 bg-error-light rounded stats-card p-3">
          <misc-time-to-text
            no-color
            class="font-bold text-error text-lg"
            :time="stats.lost_time"
          />

          <div class="font-medium text-slate-600 text-sm">الوقت الضائع</div>
        </div>
      </div>
    </div>

    <div class="bg-white rounded-xl shadow-lg p-8 mb-32">
      <div class="text-slate-800 text-xl font-bold">
        البرامج المسجلة

        <small class="text-slate-400" v-if="dates.from && dates.to">
          {{
            `(${$dayjs(dates.from).format("dddd DD-MM")}, ${$dayjs(
              dates.to
            ).format("dddd DD-MM")})`
          }}
        </small>
      </div>

      <small class="block text-slate-500 mb-3">
        اسحب نحو اليسار للتعديل أو الحذف
      </small>

      <div v-if="loading">
        <spinner-loader />
      </div>

      <div v-else>
        <template v-for="(program, index) in sortedPrograms">
          <swipe-out :key="index">
            <template v-slot="{ close }">
              <div class="flex items-center justify-between" @click="close">
                <span class="text-slate-600 text-sm font-medium">
                  {{ $dayjs(program.date).format("dddd DD-MM") }}
                </span>

                <div
                  class="text-lg font-bold"
                  :class="pointsColor(program.points)"
                >
                  {{ program.points }}
                </div>
              </div>
            </template>

            <template #right="{ close }">
              <tailwind-delete-btn
                @click="deleteProgram(program.id, close)"
              ></tailwind-delete-btn>
              <tailwind-edit-btn
                @click="
                  $router.push(`/profile/${user.id}/program/${program.id}`)
                "
              ></tailwind-edit-btn>
            </template>
          </swipe-out>

          <div
            :key="(index + 1) * -1"
            class="border-t border-dashed border-slate-300 my-2"
          ></div>
        </template>
      </div>
    </div>
  </div>
</template>

<script>
import { SwipeOut } from "vue-swipe-actions";
import "vue-swipe-actions/dist/vue-swipe-actions.css";
import { createHelpers } from "vuex-map-fields";

// two way binding for vuex data
const { mapFields: mapProgram } = createHelpers({
  getterType: "program/getField",
  mutationType: "program/updateField",
});

export default {
  components: { SwipeOut },

  data: () => ({
    loading: false,

    datesFilter: [
      { text: "الاسبوع الحالي", value: "current" },

      { text: "الاسبوع الماضي", value: "last" },

      { text: "كل شيء", value: "all" },

      { text: "تخصيص", value: "custom" },
    ],

    detailsModal: false,
  }),

  async fetch() {
    this.loading = true;
    const userId = this.$route.params.id;

    await this.$store.dispatch("program/listByStudent", userId);

    this.loading = false;
  },

  computed: {
    user() {
      return this.$store.state.user || {};
    },

    dates() {
      return this.$store.getters["program/dates"];
    },

    missingPrograms() {
      return this.$store.getters["program/missingPrograms"];
    },

    ...mapProgram([
      "programs",
      "average",
      "previous_week_avg",
      "stats",
      "dateFilter",
      "customDate.from",
      "customDate.to",
    ]),

    sortedPrograms() {
      return [...this.programs].sort((a, b) => {
        return new Date(b.date) - new Date(a.date);
      });
    },

    watchers() {
      return {
        ...this.dateFilter,
        from: this.from,
        to: this.to,
      };
    },
  },

  watch: {
    watchers() {
      this.$fetch();
    },
  },

  methods: {
    pointsColor(points) {
      if (points >= 80) return "text-success";
      if (points >= 60) return "text-warning";
      else return "text-error";
    },

    async deleteProgram(programId, close) {
      try {
        await this.$store.dispatch("program/delete", programId);

        close();

        this.$fetch();
      } catch (error) {}
    },
  },
};
</script>

<style lang="postcss">
.stats-card {
  @apply border border-dashed flex items-center justify-center flex-col;
}
</style>
