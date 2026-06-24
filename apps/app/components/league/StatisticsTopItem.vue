<template>
  <div
    class="flex justify-between items-center font-black bg-gradient-to-br p-4"
    :class="background"
  >
    <div class="flex-grow">
      <div class="text-white">1</div>

      <div class="text-xl text-white">
        {{ name }}
      </div>
    </div>

    <div class="text-3xl text-white font-black">
      {{ number }}
    </div>
  </div>
</template>

<script>
export default {
  props: {
    name: { type: String, required: true },
    number: { type: [String, Number], required: true },
    background: {
      type: String,
      default: "from-success to-primary",
    },
  },
};
</script>

<style></style>
