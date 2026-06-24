<template>
  <div
    class="border-4 rounded-full flex items-center justify-center"
    :class="`${bg} ${border} ${size}`"
  >
    <slot></slot>
  </div>
</template>

<script>
export default {
  props: {
    color: { type: String, required: true },
    small: { type: Boolean, default: false },
  },

  computed: {
    bg() {
      switch (this.color) {
        case "green":
          return "bg-success";
        case "red":
          return "bg-error";
        case "yellow":
          return "bg-warning";
        case "gray":
          return "bg-gray-200";
      }
    },

    border() {
      switch (this.color) {
        case "green":
          return "border-success";
        case "red":
          return "border-error";
        case "yellow":
          return "border-warning";
        case "gray":
          return "border-gray";
      }
    },

    size() {
      return this.small ? "w-4 h-4" : "w-8 h-8";
    },
  },
};
</script>

<style></style>
