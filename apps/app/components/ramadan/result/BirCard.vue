<template>
  <div class="border border-dashed rounded-lg shadow p-4 mb-2" :class="classes">
    <div class="flex items-center gap-x-4 mb-2">
      <misc-circle small :color="bir.color" class="mb-1" />

      <div class="font-bold flex-grow">مواقف البر</div>

      <div class="font-bold text-xl" :class="textClasses">
        {{ bir.points }}
      </div>
    </div>

    <p>
      تحتاج لمحصلة 3 مواقف للحصول على نقطة خضراء وموقف على الأقل للحصول على نقطة
      صفراء
    </p>
  </div>
</template>

<script>
export default {
  props: {
    bir: { type: Object, required: true },
  },

  computed: {
    classes() {
      return {
        "bg-error-light border-error": this.bir.color === "red",
        "bg-success-light border-success": this.bir.color === "green",
        "bg-warning-light border-warning": this.bir.color === "yellow",
      };
    },

    textClasses() {
      return {
        "text-error": this.bir.color === "red",
        "text-success": this.bir.color === "green",
        "text-warning": this.bir.color === "yellow",
      };
    },
  },
};
</script>

<style></style>
