<template>
  <div class="border border-dashed rounded-lg shadow p-4 mb-2" :class="classes">
    <div class="flex items-center gap-x-4 mb-2">
      <misc-circle small :color="program.color" class="mb-1" />

      <div class="font-bold flex-grow">العلامة</div>

      <div class="font-bold text-xl" :class="textClasses">
        {{ program.mark | percent(0, 1) }}
      </div>
    </div>

    <p>{{ description }}</p>
    <p>{{ motivate }}</p>
  </div>
</template>

<script>
export default {
  props: {
    program: { type: Object, required: true },
  },

  computed: {
    classes() {
      return {
        "bg-error-light border-error": this.program.color === "red",
        "bg-success-light border-success": this.program.color === "green",
        "bg-warning-light border-warning": this.program.color === "yellow",
      };
    },

    textClasses() {
      return {
        "text-error": this.program.color === "red",
        "text-success": this.program.color === "green",
        "text-warning": this.program.color === "yellow",
      };
    },

    description() {
      switch (this.program.color) {
        case "red":
          return "للاسف تدل العلامة على أنك ظالم لنفسك";
        case "green":
          return "علامتك تدل على أنك سابق بالخيرات بإذن الله";
        case "yellow":
          return "علامتك تدل على أنك مقتصد";
      }
    },

    motivate() {
      switch (this.program.color) {
        case "red":
          return "لا تيأس! حاول غداً ان تعمل على تحسينها";
        case "yellow":
          return "ثابر حتى الوصول للعلامة الكاملة";
        case "green":
          return "استمر! وثابر في طاعتك لله";
      }
    },
  },
};
</script>

<style></style>
