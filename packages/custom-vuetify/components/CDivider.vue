<template>
  <v-divider v-bind="$props" :class="$props.dashed | classes" v-on="$listeners">
    <template #default>
      <slot name="default" />
    </template>
  </v-divider>
</template>

<script>
import { VDivider } from 'vuetify/lib'

export default {
  filters: {
    classes: (dashed) => (dashed ? 'v-divider--dashed' : ''),
  },

  extends: VDivider,

  props: {
    dashed: Boolean,
  },
}
</script>

<style lang="scss">
.v-divider--dashed {
  border: dashed;
  border-width: 2px 0 0 0;
}
.v-divider--dashed.v-divider--vertical {
  border-width: 0 2px 0 0;
}
</style>
