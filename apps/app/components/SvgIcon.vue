<template>
  <div class="w-8 h-8">
    <img :src="require(`~/assets/icons/${icon}.svg`)" :alt="icon" />
  </div>
</template>

<script>
export default {
  props: {
    icon: { type: String, required: true },
  },
};
</script>

<style></style>
