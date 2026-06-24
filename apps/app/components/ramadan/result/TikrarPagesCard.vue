<template>
  <div class="border border-dashed rounded-lg shadow p-4 mb-2" :class="classes">
    <div class="flex items-center gap-x-4 mb-2">
      <misc-circle small :color="tikrarPages.color" class="mb-1" />

      <div class="font-bold flex-grow">صفحات التكرار المراجعة</div>

      <div class="font-bold text-xl" :class="textClasses">
        {{ tikrarPages.pages }}
      </div>
    </div>

    <p>
      لتأخذ النقطة الخضراء يجب عليك مراجعة المطلوب منك وهو
      <strong class="mx-1">{{ tikrarPagesGoal }} تكرار</strong>
    </p>
  </div>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  props: {
    tikrarPages: { type: Object, required: true },
  },

  computed: {
    ...mapGetters(["tikrarPagesGoal"]),

    classes() {
      return {
        "bg-error-light border-error": this.tikrarPages.color === "red",
        "bg-success-light border-success": this.tikrarPages.color === "green",
        "bg-warning-light border-warning": this.tikrarPages.color === "yellow",
      };
    },

    textClasses() {
      return {
        "text-error": this.tikrarPages.color === "red",
        "text-success": this.tikrarPages.color === "green",
        "text-warning": this.tikrarPages.color === "yellow",
      };
    },
  },
};
</script>

<style></style>
