<template>
  <!-- lightClasses is a global filter defined in plugins filters -->
  <v-btn
    v-bind="$props"
    :class="$props.light | lightClasses($props.color)"
    v-on="$listeners"
  >
    <template #default>
      <slot name="default" />
    </template>
  </v-btn>
</template>

<script>
import { VBtn } from 'vuetify/lib'

export default {
  extends: VBtn,

  props: {
    elevation: { type: [String, Number], default: 0 },
    light: { type: Boolean, default: false },
  },
}
</script>
