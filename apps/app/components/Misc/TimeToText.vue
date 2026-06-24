<template>
  <span
    :class="{
      'text-error': !noColor && time == 0,
      'text-warning': !noColor && time > 0 && time < 0.5,
      'text-success': !noColor && time >= 0.5,
    }"
    >{{ convertTimeToText(time) }}</span
  >
</template>

<script>
export default {
  props: {
    time: { type: [Number, String], default: 0 },
    noColor: { type: Boolean, default: false },
  },

  methods: {
    // numToText to convert time from number to text:
    // for example: 0.25 will be: "ربع ساعة"
    // 1.5 will be: "ساعة ونصف"

    convertTimeToText(time) {
      let hour = Math.floor(time);
      let min = (time - hour) * 60;
      let min_text = "";
      let hour_text = "";

      switch (min) {
        case 0:
          min_text = "";
          break;
        case 15:
          min_text = "ربع";
          break;
        case 30:
          min_text = "نصف";
          break;
        case 45:
          min_text = "3/4";
          break;
      }

      switch (hour) {
        case 0:
          hour_text = "0";
          break;
        case 1:
          hour_text = "ساعة";
          break;
        case 2:
          hour_text = "ساعتين";
          break;
        default:
          hour_text = `${hour} ساعات`;
          break;
      }

      if (min_text === "" && hour_text === "0") return "لا شيء";
      if (min_text === "") return `${hour_text}`;
      if (hour_text === "0") return `${min_text} ساعة`;

      return `${hour_text} و ${min_text}`;
    },
  },
};
</script>

<style></style>
