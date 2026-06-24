<template>
  <div
    class="relative rounded-lg px-8"
    :class="{
      [recordBackground]: true,
      'py-3 mb-4': isInTopThree && hasPoints,
      'py-2 mb-1': !isInTopThree || !hasPoints,
    }"
  >
    <div class="flex items-center gap-x-4" :class="recordTextColor">
      <img
        v-if="recordIcon"
        class="absolute -top-3 -right-3 h-8"
        :src="recordIcon"
      />

      <div
        class="h-8 w-8 flex items-center justify-center rounded bg-black bg-opacity-5"
      >
        <div class="font-bold text-lg">
          {{ index }}
        </div>
      </div>

      <div class="flex-grow">
        <span class="font-semibold text-lg">
          {{ record.student.name }}
        </span>
      </div>

      <div class="flex items-center gap-x-2">
        <template v-if="record.new_pages">
          <span class="text-3xl font-bold">
            {{ record.new_pages }}
          </span>
          جديد
        </template>

        <div v-if="record.new_pages && record.old_pages">_</div>

        <template v-if="record.old_pages">
          <span class="text-3xl font-bold">
            {{ record.old_pages }}
          </span>
          قديم
        </template>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    record: { type: Object, required: true },
    index: { type: Number, required: true },
  },

  computed: {
    recordIcon() {
      if (!this.hasPoints) return null;

      switch (this.index) {
        case 1:
          return require("~/assets/images/gold.png");
        case 2:
          return require("~/assets/images/silver.png");
        case 3:
          return require("~/assets/images/bronze.png");
        default:
          return null;
      }
    },

    recordBackground() {
      if (!this.hasPoints) return "bg-slate-100";

      switch (this.index) {
        case 1:
          return "bg-yellow-50";
        case 2:
          return "bg-slate-200";
        case 3:
          return "bg-orange-50";
        default:
          return "bg-slate-100";
      }
    },

    recordTextColor() {
      if (!this.hasPoints) return "text-slate-600";

      switch (this.index) {
        case 1:
          return "text-yellow-500";
        case 2:
          return "text-primary";
        case 3:
          return "text-bronze";
        default:
          return "text-slate-600";
      }
    },

    isInTopThree() {
      return this.index < 3;
    },

    hasPoints() {
      return this.record.points > 0;
    },
  },
};
</script>

<style></style>
