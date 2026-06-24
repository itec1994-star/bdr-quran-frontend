<template>
  <div class="lg:min-h-screen font-alexandria relative bg-[#11131b] py-8">
    <div class="container relative z-10">
      <div class="flex items-center justify-between pb-8">
        <div class="text-6xl font-extrabold text-white">
          Statistics
          <small v-if="filter !== 'Total'"> for {{ filter.name }} </small>
        </div>

        <div class="tabs result-tabs flex justify-center tabs-boxed">
          <a
            class="tab px-8 font-bold"
            :class="{ 'tab-active': filter === 'Total' }"
            @click="filter = 'Total'"
          >
            Total
          </a>

          <a
            class="tab px-8 font-bold"
            :class="{ 'tab-active': filter !== 'Total' }"
            @click="roundDialog = true"
          >
            Weekly
          </a>
        </div>
      </div>

      <DotsLoader v-if="loading" />

      <template v-else>
        <div
          class="grid md:grid-cols-2 lg:grid-cols-3 justify-center gap-x-3 gap-y-6 mb-8"
        >
          <div class="col-span-1">
            <div class="text-slate-200 text-center font-bold mb-2">
              Hifz Weekly Target
            </div>

            <div class="rounded-lg overflow-hidden border border-slate-700">
              <league-statistics-top-item
                :name="topHifzTargetAchieved?.[0]?.name"
                :number="topHifzTargetAchieved?.[0]?.result.hifz_goal_achieved"
              />

              <!-- loop from topHifzTargetAchieved from 2  -->
              <league-statistics-line-item
                v-for="(student, index) in topHifzTargetAchieved?.slice(1)"
                :key="student.name"
                :index="index + 2"
                :name="student.name"
                :number="student.result.hifz_goal_achieved"
              />
            </div>
          </div>

          <div class="col-span-1">
            <div class="text-slate-200 text-center font-bold mb-2">
              Tekrar Weekly Target
            </div>

            <div class="rounded-lg overflow-hidden border border-slate-700">
              <league-statistics-top-item
                :name="topRepeatTargetAchieved?.[0]?.name"
                :number="
                  topRepeatTargetAchieved?.[0]?.result.repeat_goal_achieved
                "
              />

              <!-- loop from topRepeatTargetAchieved from 2  -->
              <league-statistics-line-item
                v-for="(student, index) in topRepeatTargetAchieved?.slice(1)"
                :key="student.name"
                :index="index + 2"
                :name="student.name"
                :number="student.result.repeat_goal_achieved"
              />
            </div>
          </div>

          <div class="col-span-1">
            <div class="text-slate-200 text-center font-bold mb-2">
              Highest percentage
            </div>

            <div class="rounded-lg overflow-hidden border border-slate-700">
              <league-statistics-top-item
                :name="topPercentage?.[0]?.name"
                :number="topPercentage?.[0]?.result.percentage_avg | percent"
              />

              <!-- loop from topPercentage from 2  -->
              <league-statistics-line-item
                v-for="(student, index) in topPercentage?.slice(1)"
                :key="student.name"
                :index="index + 2"
                :name="student.name"
                :number="student.result.percentage_avg | percent"
              />
            </div>
          </div>

          <div class="col-span-1">
            <div class="text-slate-200 text-center font-bold mb-2">
              Highest Hifz pages
            </div>

            <div class="rounded-lg overflow-hidden border border-slate-700">
              <league-statistics-top-item
                background="from-primary to-accent"
                :name="topHifz?.[0]?.name"
                :number="topHifz?.[0]?.result.hifz_result"
              />

              <!-- loop from topHifz from 2  -->
              <league-statistics-line-item
                v-for="(student, index) in topHifz?.slice(1)"
                :key="student.name"
                :index="index + 2"
                :name="student.name"
                :number="student.result.hifz_result"
              />
            </div>
          </div>

          <div class="col-span-1">
            <div class="text-slate-200 text-center font-bold mb-2">
              Highest Tekrar pages
            </div>

            <div class="rounded-lg overflow-hidden border border-slate-700">
              <league-statistics-top-item
                background="from-primary to-accent"
                :name="topRepeat?.[0]?.name"
                :number="topRepeat?.[0]?.result.repeat_result"
              />

              <!-- loop from topRepeat from 2  -->
              <league-statistics-line-item
                v-for="(student, index) in topRepeat?.slice(1)"
                :key="student.name"
                :index="index + 2"
                :name="student.name"
                :number="student.result.repeat_result"
              />
            </div>
          </div>

          <div class="col-span-1">
            <div class="text-slate-200 text-center font-bold mb-2">
              Highest Points
            </div>

            <div class="rounded-lg overflow-hidden border border-slate-700">
              <league-statistics-top-item
                background="from-primary to-accent"
                :name="topPoints?.[0]?.name"
                :number="topPoints?.[0]?.result.points_sum"
              />

              <!-- loop from topPoints from 2  -->
              <league-statistics-line-item
                v-for="(student, index) in topPoints?.slice(1)"
                :key="student.name"
                :index="index + 2"
                :name="student.name"
                :number="student.result.points_sum"
              />
            </div>
          </div>
        </div>

        <div class="flex justify-center">
          <nuxt-link
            :to="`/league/standings/${$route.params.group}/`"
            class="btn btn-primary"
          >
            view standings
          </nuxt-link>
        </div>

        <tailwind-modal v-model="roundDialog">
          <div class="text-xl font-bold text-center mb-4">select Round</div>

          <button
            v-for="round in rounds"
            :key="round.id"
            class="bg-slate-200 w-full flex items-center justify-between rounded p-3 mb-2"
            @click="filter = round"
          >
            <div class="text-slate-800">
              {{ round.name }}
            </div>

            <div
              :class="{
                'text-accent bg-accent-light': round.status === 'scheduled',
                'text-success bg-success-light': round.status === 'active',
                'text-slate-700 bg-slate-200': round.status === 'ended',
              }"
              class="text-xs px-4 py-1"
            >
              {{ round.status }}
            </div>
          </button>
        </tailwind-modal>
      </template>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import { createHelpers } from "vuex-map-fields";

const { mapFields: mapSession } = createHelpers({
  getterType: "round/getField",
  mutationType: "round/updateField",
});

export default {
  layout: "empty",

  data: () => ({
    loading: false,
    filter: "Total",

    roundDialog: false,
  }),

  async asyncData({ store }) {
    await store.dispatch("round/list");
  },

  async fetch() {
    this.loading = true;
    this.roundDialog = false;

    const group = this.$route.params.group;
    const payload = {
      group,
      round: this.filter === "Total" ? undefined : this.filter.id,
    };

    await this.$store.dispatch("league/students", payload);

    this.loading = false;
  },

  computed: {
    ...mapSession(["rounds"]),

    ...mapGetters("league", [
      "topHifzTargetAchieved",
      "topRepeatTargetAchieved",
      "topPercentage",
      "topHifz",
      "topRepeat",
      "topPoints",
    ]),
  },

  watch: {
    filter() {
      this.$fetch();
    },
  },
};
</script>
