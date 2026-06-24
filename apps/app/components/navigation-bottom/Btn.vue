<template>
  <nuxt-link
    replace
    :to="`/profile/${user.id}/${page}`"
    class="bottom-navigation__item"
    :class="{ active: $route.name.includes(page) }"
  >
    <slot />
  </nuxt-link>
</template>

<script>
export default {
  props: {
    page: { type: String, required: true },
  },

  computed: {
    user() {
      return this.$store.state.user || {};
    },
  },
};
</script>
<style lang="scss">
.bottom-navigation__item {
  @apply transition-colors flex flex-grow justify-center text-gray-500 flex-col items-center h-full py-2 grayscale;
}

.bottom-navigation__item.active {
  @apply text-primary grayscale-0;
}
</style>
