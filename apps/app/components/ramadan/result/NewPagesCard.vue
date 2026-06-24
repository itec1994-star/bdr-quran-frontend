<template>
  <div class="border border-dashed rounded-lg shadow p-4 mb-2" :class="classes">
    <div class="flex items-center gap-x-4 mb-2">
      <misc-circle small :color="newPages.color" class="mb-1" />

      <div class="font-bold flex-grow">صفحات الجديد</div>

      <div class="font-bold text-xl" :class="textClasses">
        {{ newPages.pages | Rounded }}
      </div>
    </div>

    <p>
      لتأخذ النقطة الخضراء يجب عليك حفظ المطلوب منك وهو
      <strong class="mx-1">{{ newPagesGoal }} جديد</strong>
    </p>
  </div>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  filters: {
    // round number to the nearest 0.25
    Rounded(value) {
      return Math.round(value * 4) / 4;
    },
  },

  props: {
    newPages: { type: Object, required: true },
  },

  computed: {
    ...mapGetters(["newPagesGoal"]),

    classes() {
      return {
        "bg-error-light border-error": this.newPages.color === "red",
        "bg-success-light border-success": this.newPages.color === "green",
        "bg-warning-light border-warning": this.newPages.color === "yellow",
      };
    },

    textClasses() {
      return {
        "text-error": this.newPages.color === "red",
        "text-success": this.newPages.color === "green",
        "text-warning": this.newPages.color === "yellow",
      };
    },
  },
};
</script>

<style></style>
