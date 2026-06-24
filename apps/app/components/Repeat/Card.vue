<template>
  <nuxt-link
    class="repeat-card"
    :class="`${borderColor}`"
    :to="cardLink"
  >
    <div class="flex-grow">
      <div class="font-medium text-slate-700">
        {{ repeat.name }}

        <span
          :class="`${textColor} ${bgLightColor} text-sm font-medium rounded px-4 mx-2`"
        >
          {{ dateText }}
        </span>
      </div>
    </div>

    <div class="chip" :class="`${textColor}`">
      {{ repeat.repeats }}

      <span
        v-if="repeat.last_mark"
        :class="markColor"
        class="text-sm font-normal mr-1"
      >
        {{ repeat.last_mark }}/10
      </span>
    </div>
  </nuxt-link>
</template>

<script>
export default {
  props: {
    repeat: { type: Object, required: true },
    studentId: { type: [Number, String], default: null },
  },

  computed: {
    cardLink() {
      if (this.studentId) {
        return `/profile/${this.studentId}/repeats/${this.repeat.surah_index}`;
      }
      return `repeats/${this.repeat.surah_index}`;
    },

    cardColor() {
      return this.repeat.color;
    },

    bgLightColor() {
      switch (this.cardColor) {
        case "success":
          return "bg-success-light";

        case "error":
          return "bg-error-light";

        case "warning":
          return "bg-warning-light";

        case "gray":
          return "bg-gray-50";

        case "black":
          return "bg-gray-700";
      }
    },

    textColor() {
      switch (this.cardColor) {
        case "success":
          return "text-success";

        case "warning":
          return "text-warning";

        case "error":
          return "text-error";

        case "gray":
          return "text-gray-300";

        case "black":
          return "text-white";
      }
    },

    borderColor() {
      switch (this.cardColor) {
        case "success":
          return "border-success";

        case "warning":
          return "border-warning";

        case "error":
          return "border-error";

        case "gray":
          return "border-gray-300";

        case "black":
          return "border-gray-900";
      }
    },

    markColor() {
      return this.repeat.last_mark >= 9
        ? "text-success"
        : this.repeat.last_mark >= 5
        ? "text-warning"
        : "text-error";
    },

    dateText() {
      if (this.repeat.last_status === "draft") return "عرض التفاصيل";

      switch (this.repeat.days_remaining) {
        case 1:
          return "بقي يوم";

        case 2:
          return "بقي يومين";

        case 3:
          return "بقي 3 أيام";

        case 4:
          return "بقي 4 أيام";

        default:
          return this.repeat.last_repeat;
      }
    },
  },
};
</script>

<style lang="scss">
.repeat-card {
  @apply flex items-center bg-white border border-dashed rounded-xl mb-3 py-4 px-6;
}

.chip {
  @apply flex items-center text-2xl font-extrabold leading-none text-center mb-0;
}
</style>
