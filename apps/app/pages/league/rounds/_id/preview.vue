<template>
  <div class="lg:min-h-screen font-alexandria bg-[#11131b] py-8">
    <div class="container">
      <div v-if="!loading" class="flex flex-col items-center">
        <div class="gradient-title mb-2">
          {{ round.name }}
        </div>

        <div
          class="text-2xl font-extralight uppercase text-center text-white mb-8"
        >
          {{ round.group }} Group
        </div>

        <div
          v-for="(match, index) in round.matches"
          :key="index"
          class="grid grid-cols-4 w-full mb-px"
        >
          <div class="goal-card rounded-l">
            <div class="text-sm text-[#e18017]">
              <strong class="font-black text-lg leading-none">
                {{ match.first_hifz_result }} / {{ match.first_hifz_goal }}
              </strong>

              <div class="font-thin leading-none">Jadeed</div>
            </div>

            <div class="text-sm text-[#faca12]">
              <strong class="font-black text-lg leading-none">
                {{ match.first_repeat_result }} / {{ match.first_repeat_goal }}
              </strong>

              <div class="font-thin leading-none">Tekrar</div>
            </div>
          </div>

          <div class="col-span-2">
            <round-match-card v-if="match" :match="match" />
          </div>

          <div class="goal-card rounded-r">
            <div class="text-sm text-[#e18017]">
              <strong class="font-black text-lg leading-none">
                {{ match.second_hifz_result }} / {{ match.second_hifz_goal }}
              </strong>

              <div class="font-thin leading-none">Jadeed</div>
            </div>

            <div class="text-sm text-[#faca12]">
              <strong class="font-black text-lg leading-none">
                {{ match.second_repeat_result }} /
                {{ match.second_repeat_goal }}
              </strong>

              <div class="font-thin leading-none">Tekrar</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { createHelpers } from "vuex-map-fields";

const { mapFields: mapRound } = createHelpers({
  getterType: "round/getField",
  mutationType: "round/updateField",
});

export default {
  layout: "empty",

  data: () => ({
    loading: false,
  }),

  async fetch() {
    this.loading = true;

    const roundId = this.$route.params.id;

    await this.$store.dispatch("round/get", roundId);

    this.loading = false;
  },

  computed: {
    ...mapRound(["round"]),
  },

  methods: {
    refreshPage() {
      this.$nuxt.refresh();
    },
  },
};
</script>

<style lang="scss">
.goal-card {
  @apply col-span-1 bg-[#1e2433] text-slate-400 px-4 py-2 flex items-center gap-x-4 text-center justify-between;
}
</style>
