<template>
  <c-btn v-bind="createProps" @click="$emit('click')">
    <v-icon :left="!$vuetify.breakpoint.xs">mdi-plus</v-icon>
    <slot v-if="!$vuetify.breakpoint.xs" name="default" />
  </c-btn>
</template>

<script>
export default {
  props: {
    link: { type: String, default: '' },
    light: { type: Boolean, default: true },
  },

  computed: {
    createProps() {
      return {
        color: 'primary',
        tile: true,
        fab: this.$vuetify.breakpoint.xs,
        light: this.light,
        nuxt: !!this.link,
        to: this.link,
      }
    },
  },
}
</script>

<style></style>
