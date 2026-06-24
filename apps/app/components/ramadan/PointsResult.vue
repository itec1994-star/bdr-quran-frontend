<template>
  <div
    class="flex justify-center"
    :class="{ 'gap-x-4': !small, 'gap-x-1': small }"
  >
    <misc-circle :small="small" :color="result.program.color" class="mb-1" />

    <misc-circle :small="small" :color="result.new.color" class="mb-1" />

    <misc-circle :small="small" :color="result.tikrar.color" class="mb-1" />

    <misc-circle :small="small" :color="result.e_siam.color" class="mb-1" />
  </div>
</template>

<script>
export default {
  props: {
    result: { type: Object, required: true },
    small: { type: Boolean, default: false },
  },
};
</script>

<style></style>
