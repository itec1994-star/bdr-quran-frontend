<template>
  <div class="border border-dashed rounded-lg shadow p-4 mb-2" :class="classes">
    <div class="flex items-center gap-x-4 mb-2">
      <misc-circle small :color="suhbah.color" class="mb-1" />

      <div class="font-bold flex-grow">ساعات الصحبة</div>

      <div class="font-bold text-xl" :class="textClasses">
        {{ suhbah.hours | Rounded }}
      </div>
    </div>

    <p>لتحصل عل النقطة الخضراء تحتاج ساعتين صحبة على الأقل</p>
  </div>
</template>

<script>
export default {
  filters: {
    // round number to the nearest 0.25
    Rounded(value) {
      return Math.round(value * 4) / 4;
    },
  },
  props: {
    suhbah: { type: Object, required: true },
  },

  computed: {
    classes() {
      return {
        "bg-error-light border-error": this.suhbah.color === "red",
        "bg-success-light border-success": this.suhbah.color === "green",
        "bg-warning-light border-warning": this.suhbah.color === "yellow",
      };
    },

    textClasses() {
      return {
        "text-error": this.suhbah.color === "red",
        "text-success": this.suhbah.color === "green",
        "text-warning": this.suhbah.color === "yellow",
      };
    },
  },
};
</script>

<style></style>
