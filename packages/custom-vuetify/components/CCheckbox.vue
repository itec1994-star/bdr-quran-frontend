<template>
  <v-checkbox class="mt-1 mb-5" v-bind="$props" :ripple="false" v-on="$listeners">
    <template #label>
      <div class="text-h6">
        <slot name="label"></slot>
      </div>
    </template>
  </v-checkbox>
</template>

<script>
import { VCheckbox } from 'vuetify/lib'

export default {
  extends: VCheckbox,

  props: {
    ripple: { type: Boolean, default: true },
    hideDetails: { type: Boolean, default: true },
  },
}
</script>
