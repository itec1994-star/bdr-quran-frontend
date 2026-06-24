<template>
  <!-- lightClasses is a global filter defined in plugins vue2-filters -->
  <v-chip
    v-bind="$props"
    :class="$props.light | lightClasses($props.color)"
    v-on="$listeners"
  >
    <template #default>
      <div class="font-weight-medium">
        <slot name="default" />
      </div>
    </template>
  </v-chip>
</template>

<script>
import { VChip } from 'vuetify/lib'

export default {
  extends: VChip,

  props: {
    label: { type: Boolean, default: true },
    closeIcon: { type: String, default: 'mdi-close' },
    xSmall: { type: Boolean, default: true },
    light: { type: Boolean, default: true },
  },
}
</script>
