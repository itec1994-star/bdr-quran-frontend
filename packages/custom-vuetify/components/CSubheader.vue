<template>
  <v-subheader
    class="subtitle-2 font-weight-medium text-uppercase my-1"
    :class="`${color}--text`"
  >
    <slot name="default"></slot>
  </v-subheader>
</template>

<script>
export default {
  props: {
    color: { type: String, default: 'gray-500' },
  },
}
</script>
