<template>
  <div class="flex items-center justify-between bg-white-transparent-4">
    <div
      class="competitor-container-dark competitor-one"
      :class="{
        'bg-rose-800 text-rose-800': isFirstLosing,
        'bg-emerald-500 text-emerald-500': isFirstWinning,
        'bg-[#49577b] text-[#49577b]': !isFirstLosing && !isFirstWinning,
      }"
      style="flex: 1 1 0%"
    >
      <span class="text-white flex-grow">
        {{ match.first_name }}
      </span>

      <span class="font-black text-white">
        {{ match.first_result_percentage | percent }}
      </span>
    </div>

    <div class="competitor-vs-dark">VS</div>

    <div
      class="competitor-container-dark competitor-two"
      :class="{
        'bg-rose-800 text-rose-800': isSecondLosing,
        'bg-emerald-500 text-emerald-500': isSecondWinning,
        'bg-[#49577b] text-[#49577b]': !isSecondLosing && !isSecondWinning,
      }"
      style="flex: 1 1 0%"
    >
      <span class="font-black text-white">
        {{ match.second_result_percentage | percent }}
      </span>

      <span class="flex-grow text-end text-white">
        {{ match.second_name }}
      </span>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    match: { type: Object, required: true },
  },

  computed: {
    isFirstWinning() {
      // first_hifz_result should be equal or greater than first_hifz_goal
      // first_repeat_result should be equal or greater than first_repeat_goal
      // first_result_percentage should  greater than second_result_percentage
      return (
        this.match.first_hifz_result >= this.match.first_hifz_goal &&
        this.match.first_repeat_result >= this.match.first_repeat_goal
      );
    },

    isFirstLosing() {
      // first_hifz_result is less than first_hifz_goal
      // first_repeat_result is less than first_repeat_goal
      // first_result_percentage is less second_result_percentage

      return (
        this.match.first_hifz_result < this.match.first_hifz_goal ||
        this.match.first_repeat_result < this.match.first_repeat_goal
      );
    },

    isSecondWinning() {
      return (
        this.match.second_hifz_result >= this.match.second_hifz_goal &&
        this.match.second_repeat_result >= this.match.second_repeat_goal
      );
    },

    isSecondLosing() {
      return (
        this.match.second_hifz_result < this.match.second_hifz_goal ||
        this.match.second_repeat_result < this.match.second_repeat_goal
      );
    },
  },
};
</script>

<style lang="scss">
.competitor-container-dark {
  @apply flex relative  items-center justify-between p-2 px-4 h-[56px];
  flex: 1 1 0%;

  &::after {
    content: "";
    position: absolute;
    border-radius: 4px;
    content: "";
    border-top: 30px solid transparent;
    border-bottom: 30px solid transparent;
  }

  &.competitor-one:after {
    left: 100%;
    border-left: 15px solid currentColor;
  }

  &.competitor-two:after {
    right: 100%;
    border-right: 15px solid currentColor;
  }
}

.competitor-vs-dark {
  @apply flex items-center text-center font-bold italic h-[56px] bg-[#1e2433] text-slate-500 px-8;
}
</style>
