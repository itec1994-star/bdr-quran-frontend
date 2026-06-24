<template>
  <div
    class="flex items-center gap-x-4 bg-error-light text-error rounded px-4 py-3"
  >
    <template>
      {{ log.name }}
    </template>
  </div>
</template>

<script>
export default {
  props: {
    log: { type: Object, required: true },
  },
};
</script>

<style></style>
