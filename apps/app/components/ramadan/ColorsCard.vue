<template>
  <div class="grid grid-cols-3 rounded-lg overflow-hidden shadow">
    <div
      class="bg-success-light text-success flex justify-center items-center gap-x-2 p-2"
    >
      <misc-circle small color="green" class="mb-1" />

      <div class="font-bold">{{ colors.green }}</div>
    </div>

    <div
      class="bg-warning-light text-warning flex justify-center items-center gap-x-2 p-2"
    >
      <misc-circle small color="yellow" class="mb-1" />

      <div class="font-bold">{{ colors.yellow }}</div>
    </div>

    <div
      class="bg-error-light text-error flex justify-center items-center gap-x-2 p-2"
    >
      <misc-circle small color="red" class="mb-1" />

      <div class="font-bold">{{ colors.red }}</div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    colors: { type: Object, required: true },
  },
};
</script>

<style></style>
