<template>
  <div class="lg:min-h-screen font-alexandria relative bg-[#11131b] py-8">
    <div class="container relative z-10">
      <div class="flex flex-col items-center">
        <div class="gradient-title pb-8">Standings</div>
      </div>

      <DotsLoader v-if="loading" />

      <div v-else>
        <table class="w-full mb-8">
          <thead class="text-sm font-thin text-[#11131b] mb-2">
            <tr class="bg-slate-200">
              <th colspan="2" class="rounded-l"></th>
              <th class="w-[100px] py-4 px-6">MP</th>
              <th class="w-[100px] py-4 px-6">W</th>
              <th class="w-[100px] py-4 px-6">D</th>
              <th class="w-[100px] py-4 px-6">L</th>
              <th class="w-[125px] leading-none py-4 px-6">AVG</th>
              <th class="w-[125px] leading-none py-4 px-6">HIFZ GOAL</th>
              <th class="w-[125px] leading-none py-4 px-6">TEKRAR GOAL</th>
              <th class="text-right font-black py-4 px-6 rounded-r">POINTS</th>
            </tr>
          </thead>
          <tbody class="mt-2">
            <tr class="h-5 bg-transparent">
              <td colspan="100%"></td>
            </tr>

            <tr
              v-for="(student, index) in standings"
              :key="student.id"
              class="h-[56px] border-b border-slate-700 bg-[#1e2433] text-slate-300 font-extralight"
            >
              <td
                class="order"
                :class="{
                  'bg-amber-300 text-amber-300': !index,
                  'bg-slate-300 text-slate-300': index === 1,
                  'bg-orange-400 text-orange-400': index === 2,
                }"
              >
                <div class="text-slate-800">
                  {{ index + 1 }}
                </div>
              </td>
              <td class="font-bold text-left py-3 pr-6 pl-12">
                {{ student.name }}
              </td>

              <td class="text-center py-3 px-6">
                {{ student.result.matches_count }}
              </td>

              <td class="text-center py-3 px-6">
                {{ student.result.win }}
              </td>

              <td class="text-center py-3 px-6">
                {{ student.result.draw }}
              </td>

              <td class="text-center py-3 px-6">
                {{ student.result.lose }}
              </td>

              <td class="text-center py-3 px-6">
                {{ student.result.percentage_avg | percent }}
              </td>
              <td class="text-center py-3 px-6">
                {{ student.result.hifz_goal_achieved }}
              </td>
              <td class="text-center py-3 px-6">
                {{ student.result.repeat_goal_achieved }}
              </td>
              <td class="py-3 px-6 text-right font-black text-success">
                {{ student.result.points_sum }}
              </td>
            </tr>
          </tbody>
        </table>

        <div class="flex justify-center">
          <nuxt-link
            :to="`/league/statistics/${$route.params.group}/`"
            class="btn btn-warning"
          >
            view statistics
          </nuxt-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  layout: "empty",

  data: () => ({
    loading: false,
  }),

  async fetch() {
    this.loading = true;

    const group = this.$route.params.group;

    await this.$store.dispatch("league/students", group);

    this.loading = false;
  },

  computed: {
    ...mapGetters("league", ["standings"]),
  },
};
</script>

<style lang="scss">
.order {
  @apply relative w-[50px] bg-slate-200 font-black text-slate-200 text-center;
  &::after {
    top: 0;
    content: "";
    position: absolute;
    border-top: 28px solid transparent;
    border-bottom: 28px solid transparent;
    left: 100%;
    border-left: 18px solid currentColor;
  }
}
</style>
