<template>
  <v-avatar v-bind="$props" class="lighten-5" v-on="$listeners" >
    <v-icon :size="$props.size / 2"  :color="$props.color">
      <template #default> <slot name="default" /> </template>
    </v-icon>
  </v-avatar>
</template>

<script>
import { VAvatar } from 'vuetify/lib'

export default {
  extends: VAvatar,

  props: {
    rounded: { type: Boolean, default: true },
    color: { type: String, default: 'primary' },
  },
}
</script>
